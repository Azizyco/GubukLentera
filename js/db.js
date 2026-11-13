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
    if (mem && migrate(mem)) lsave();
    return mem;
  }
  // Format lama (pertemuan per kelas) → format baru (pertemuan per murid)
  function migrate(d) {
    if (Array.isArray(d.pertemuan_murid)) return false;
    d.pertemuan_murid = [];
    const pert = d.pertemuan || [], pres = d.presensi || [];
    const kelasJml = new Map((d.kelas || []).map((k) => [k.id, k.jumlah_pertemuan]));
    for (const m of d.murid || []) {
      if (!m.jumlah_pertemuan) m.jumlah_pertemuan = kelasJml.get(m.kelas_id) || 12;
      for (const p of pert.filter((x) => x.kelas_id === m.kelas_id)) {
        const r = pres.find((x) => x.pertemuan_id === p.id && x.murid_id === m.id);
        d.pertemuan_murid.push({ id: uid(), murid_id: m.id, nomor: p.nomor, tanggal: p.tanggal, materi: p.materi || null,
          status: r?.status || null, keterangan: r?.keterangan || null, created_at: p.created_at || now(), updated_at: now() });
      }
    }
    delete d.pertemuan; delete d.presensi;
    return true;
  }
  function lsave() {
    try { localStorage.setItem(LKEY, JSON.stringify(mem)); }
    catch (e) { throw new Error("Penyimpanan browser penuh. Kurangi ukuran/jumlah foto atau gunakan Supabase."); }
  }
  async function seed() {
    if (lload()) return;
    mem = { kelas: [], murid: [], pertemuan_murid: [] };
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
      if (t === "kelas") d.murid.forEach((m) => { if (m.kelas_id === id) m.kelas_id = null; });
      if (t === "murid") d.pertemuan_murid = d.pertemuan_murid.filter((p) => p.murid_id !== id);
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

    // ----- CRUD generik: kelas, murid, pertemuan_murid -----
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
      migrate(data);
      for (const k of ["kelas", "murid", "pertemuan_murid"])
        if (!Array.isArray(data[k])) throw new Error(`File cadangan tidak valid (tabel "${k}" tidak ada)`);
      mem = data; lsave();
    },
    resetLocal() { localStorage.removeItem(LKEY); mem = null; },
  };
})();
