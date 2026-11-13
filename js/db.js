/*
 * Lapisan data. Satu API untuk dua mode:
 *  - "supabase" : bila SUPABASE_URL & SUPABASE_ANON_KEY diisi di config.js
 *  - "local"    : data disimpan di localStorage browser (untuk uji coba)
 */
const DB = (() => {
  const cfg = window.APP_CONFIG || {};
  const useSb = !!(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && window.supabase);
  const mode = useSb ? "supabase" : "local";
  const BUCKET = cfg.STORAGE_BUCKET || "foto-murid";
  const sb = useSb ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;

  const uid = () =>
    crypto.randomUUID
      ? crypto.randomUUID()
      : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
          const r = (Math.random() * 16) | 0;
          return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
        });
  const now = () => new Date().toISOString();

  /* ---------------- MODE LOKAL ---------------- */
  const LKEY = "gubuklentera_db_v1";
  let mem = null;

  function lload() {
    if (mem) return mem;
    try { mem = JSON.parse(localStorage.getItem(LKEY)); } catch { mem = null; }
    return mem;
  }
  function lsave() {
    try { localStorage.setItem(LKEY, JSON.stringify(mem)); }
    catch (e) { throw new Error("Penyimpanan browser penuh. Kurangi ukuran/jumlah foto atau gunakan Supabase."); }
  }
  async function seed() {
    if (lload()) return;
    mem = {
      kelas: [],
      murid: [], pertemuan: [], presensi: [],
    };
    lsave();
  }
  const clone = (x) => JSON.parse(JSON.stringify(x));

  const local = {
    async list(t) { return clone(lload()[t]); },
    async insert(t, row) {
      const r = { id: uid(), created_at: now(), ...row };
      lload()[t].push(r); lsave(); return clone(r);
    },
    async update(t, id, patch) {
      const r = lload()[t].find((x) => x.id === id);
      if (!r) throw new Error("Data tidak ditemukan");
      Object.assign(r, patch); lsave(); return clone(r);
    },
    async remove(t, id) {
      const d = lload();
      d[t] = d[t].filter((x) => x.id !== id);
      // relasi (meniru ON DELETE di database)
      if (t === "kelas") {
        d.murid.forEach((m) => { if (m.kelas_id === id) m.kelas_id = null; });
        const pids = new Set(d.pertemuan.filter((p) => p.kelas_id === id).map((p) => p.id));
        d.pertemuan = d.pertemuan.filter((p) => p.kelas_id !== id);
        d.presensi = d.presensi.filter((p) => !pids.has(p.pertemuan_id));
      }
      if (t === "murid") d.presensi = d.presensi.filter((p) => p.murid_id !== id);
      if (t === "pertemuan") d.presensi = d.presensi.filter((p) => p.pertemuan_id !== id);
      lsave();
    },
    async upsert(t, rows, keys) {
      const d = lload(); const out = [];
      for (const row of rows) {
        let r = d[t].find((x) => keys.every((k) => x[k] === row[k]));
        if (r) Object.assign(r, row);
        else { r = { id: uid(), created_at: now(), ...row }; d[t].push(r); }
        out.push(clone(r));
      }
      lsave(); return out;
    },
  };

  /* ---------------- MODE SUPABASE ---------------- */
  const chk = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
  const remote = {
    async list(t) {
      const all = []; const size = 1000;
      for (let from = 0; ; from += size) {
        const rows = chk(await sb.from(t).select("*").order("created_at", { ascending: true }).range(from, from + size - 1));
        all.push(...rows);
        if (rows.length < size) break;
      }
      return all;
    },
    async insert(t, row) { return chk(await sb.from(t).insert(row).select().single()); },
    async update(t, id, patch) { return chk(await sb.from(t).update(patch).eq("id", id).select().single()); },
    async remove(t, id) { chk(await sb.from(t).delete().eq("id", id)); },
    async upsert(t, rows, keys) {
      if (!rows.length) return [];
      return chk(await sb.from(t).upsert(rows, { onConflict: keys.join(",") }).select());
    },
  };

  const store = useSb ? remote : local;

  /* ---------------- API UMUM ---------------- */
  return {
    mode,
    async init() { if (!useSb) await seed(); },

    // ----- CRUD generik: kelas, murid, pertemuan, presensi -----
    list: (t) => store.list(t),
    insert: (t, row) => store.insert(t, row),
    update: (t, id, patch) => store.update(t, id, patch),
    remove: (t, id) => store.remove(t, id),
    upsert: (t, rows, keys) => store.upsert(t, rows, keys),

    // ----- foto -----
    async uploadFoto(blob) {
      if (useSb) {
        const type = blob.type || "image/webp";
        const path = `${uid()}.${type === "image/webp" ? "webp" : "jpg"}`;
        // nama file selalu unik → aman di-cache browser selama 1 tahun
        chk(await sb.storage.from(BUCKET).upload(path, blob, { contentType: type, cacheControl: "31536000", upsert: false }));
        return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
      }
      return await new Promise((res, rej) => {
        const fr = new FileReader();
        fr.onload = () => res(fr.result);
        fr.onerror = rej;
        fr.readAsDataURL(blob);
      });
    },
    async removeFoto(url) {
      if (!useSb || !url) return;
      const marker = `/object/public/${BUCKET}/`;
      const i = url.indexOf(marker);
      if (i < 0) return;
      try { await sb.storage.from(BUCKET).remove([url.slice(i + marker.length)]); } catch {}
    },

    // ----- cadangan (mode lokal) -----
    exportLocal() { return clone(lload()); },
    importLocal(data) {
      for (const k of ["kelas", "murid", "pertemuan", "presensi"])
        if (!Array.isArray(data[k])) throw new Error(`File cadangan tidak valid (tabel "${k}" tidak ada)`);
      mem = data; lsave();
    },
    resetLocal() { localStorage.removeItem(LKEY); mem = null; },
  };
})();
