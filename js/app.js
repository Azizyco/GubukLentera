/* =============================================================
   Gubuk Lentera — Presensi Bimbel (aplikasi utama)
   ============================================================= */

/* ---------- Ikon (SVG garis) ---------- */
const ICONS = {
  dashboard: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  presensi: '<path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  rekap: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  settings: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  chevL: '<path d="m15 18-6-6 6-6"/>',
  chevR: '<path d="m9 18 6-6-6-6"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
  printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/>',
  trend: '<path d="m23 6-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
  alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
  db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
};
const ic = (n, cls = "") =>
  `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ""}</svg>`;

/* ---------- Utilitas ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const parseD = (s) => { const [y, m, d] = String(s).slice(0, 10).split("-").map(Number); return new Date(y, m - 1, d); };
const toISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fmtD = (s, opt) => (s ? new Intl.DateTimeFormat("id-ID", opt || { day: "numeric", month: "long", year: "numeric" }).format(parseD(s)) : "-");
const fmtLong = (s) => fmtD(s, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const fmtShort = (s) => fmtD(s, { day: "numeric", month: "short", year: "2-digit" });
const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const initials = (n) => String(n || "?").trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
const hue = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 360; return 60 + (h % 80); };
const avatar = (m) =>
  m && m.foto_url
    ? `<img class="av" src="${esc(m.foto_url)}" alt="" loading="lazy">`
    : `<span class="av av-ph" style="--h:${hue(m?.nama || "")}">${esc(initials(m?.nama))}</span>`;
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const byNama = (a, b) => a.nama.localeCompare(b.nama, "id");

const STATUS = {
  hadir: { label: "Hadir", short: "H", color: "var(--hadir)" },
  izin: { label: "Izin", short: "I", color: "var(--izin)" },
  sakit: { label: "Sakit", short: "S", color: "var(--sakit)" },
  alpa: { label: "Alpa", short: "A", color: "var(--alpa)" },
};
const STATUS_KEYS = Object.keys(STATUS);
const countStatus = (rows) => {
  const c = { hadir: 0, izin: 0, sakit: 0, alpa: 0 };
  rows.forEach((r) => { if (c[r.status] !== undefined) c[r.status]++; });
  return c;
};

const pref = {
  get(k, d) { try { return localStorage.getItem("gl_pref_" + k) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("gl_pref_" + k, v); } catch {} },
};

/* ---------- State ---------- */
const S = {
  kelas: [], murid: [], pertemuan: [], presensi: [],
  presByPert: new Map(), presByMurid: new Map(),
  kelasId: pref.get("kelas", null),
  selPertId: null,
  draft: {},
  dirty: false,
  muridQ: "", muridKelas: "",
};

function reindex() {
  S.presByPert = new Map();
  S.presByMurid = new Map();
  for (const p of S.presensi) {
    if (!S.presByPert.has(p.pertemuan_id)) S.presByPert.set(p.pertemuan_id, []);
    S.presByPert.get(p.pertemuan_id).push(p);
    if (!S.presByMurid.has(p.murid_id)) S.presByMurid.set(p.murid_id, []);
    S.presByMurid.get(p.murid_id).push(p);
  }
  S.kelas.sort(byNama);
  S.murid.sort(byNama);
  if (!S.kelas.find((k) => k.id === S.kelasId)) S.kelasId = S.kelas[0]?.id || null;
}
async function loadAll() {
  const [kelas, murid, pertemuan, presensi] = await Promise.all(["kelas", "murid", "pertemuan", "presensi"].map((t) => DB.list(t)));
  Object.assign(S, { kelas, murid, pertemuan, presensi });
  reindex();
}
const kelasById = (id) => S.kelas.find((k) => k.id === id);
const muridOf = (kid) => S.murid.filter((m) => m.kelas_id === kid);
const pertOf = (kid) => S.pertemuan.filter((p) => p.kelas_id === kid);
const pertAt = (kid, n) => S.pertemuan.find((p) => p.kelas_id === kid && p.nomor === n);
const curKelas = () => kelasById(S.kelasId);
function setKelas(id) { S.kelasId = id; pref.set("kelas", id); }

/* ---------- Toast, modal, konfirmasi ---------- */
function toast(msg, type = "ok") {
  let box = $(".toasts");
  if (!box) { box = document.createElement("div"); box.className = "toasts"; document.body.appendChild(box); }
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  t.innerHTML = `${ic(type === "ok" ? "check" : "alert")}<span>${esc(msg)}</span>`;
  box.appendChild(t);
  setTimeout(() => { t.style.opacity = "0"; t.style.transition = "opacity .3s"; setTimeout(() => t.remove(), 300); }, 3200);
}
function modal({ title, body, foot = "", wide = false }) {
  const w = document.createElement("div");
  w.className = "modal-wrap";
  w.innerHTML = `<div class="modal glass-strong ${wide ? "wide" : ""}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="modal-h"><h3>${title}</h3><button class="icon-btn" data-close aria-label="Tutup">${ic("x")}</button></div>
      <div class="modal-b">${body}</div>${foot ? `<div class="modal-f">${foot}</div>` : ""}</div>`;
  document.body.appendChild(w);
  requestAnimationFrame(() => w.classList.add("show"));
  w.close = () => { w.classList.remove("show"); setTimeout(() => w.remove(), 200); w.onclose?.(); };
  w.addEventListener("mousedown", (e) => { if (e.target === w) w.close(); });
  w.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) w.close(); });
  setTimeout(() => { if (!w.contains(document.activeElement)) $("input:not([type=file]),select,textarea", w)?.focus(); }, 60);
  return w;
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { const all = $$(".modal-wrap.show"); all[all.length - 1]?.close(); }
});
function confirmBox(msg, { ok = "Ya, lanjutkan", danger = true, title = "Konfirmasi" } = {}) {
  return new Promise((res) => {
    const m = modal({
      title,
      body: `<p class="confirm-msg">${msg}</p>`,
      foot: `<button class="btn btn-ghost" data-close>Batal</button><button class="btn ${danger ? "btn-danger" : "btn-primary"}" data-ok>${esc(ok)}</button>`,
    });
    let done = false;
    m.onclose = () => { if (!done) res(false); };
    $("[data-ok]", m).onclick = () => { done = true; res(true); m.close(); };
  });
}
async function withBusy(btn, fn) {
  btn?.classList.add("busy");
  try { return await fn(); }
  catch (e) { console.error(e); toast(e.message || "Terjadi kesalahan", "err"); }
  finally { btn?.classList.remove("busy"); }
}

/* ---------- Foto: potong persegi, perkecil, konversi ke WebP ---------- */
const FOTO_SIZE = 400;
async function toWebp(src, sw, sh, { mirror = false, biasY = 0.5 } = {}) {
  const s = Math.min(sw, sh);
  const sx = (sw - s) / 2, sy = (sh - s) * biasY;
  const out = Math.min(FOTO_SIZE, s);
  const c = document.createElement("canvas");
  c.width = c.height = out;
  const g = c.getContext("2d");
  if (mirror) { g.translate(out, 0); g.scale(-1, 1); }
  g.drawImage(src, sx, sy, s, s, 0, 0, out, out);
  const enc = (type, q) => new Promise((r) => c.toBlob(r, type, q));
  let b = await enc("image/webp", 0.8);
  // Safari lama belum bisa membuat WebP → pakai JPEG sebagai cadangan
  if (!b || b.type !== "image/webp") b = await enc("image/jpeg", 0.85);
  if (!b) throw new Error("Gagal memproses foto");
  return b;
}
function compressImage(file) {
  return new Promise((res, rej) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      // foto potret: geser potongan sedikit ke atas agar wajah tidak terpotong
      const biasY = img.naturalHeight > img.naturalWidth ? 0.3 : 0.5;
      toWebp(img, img.naturalWidth, img.naturalHeight, { biasY }).then(res, rej);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("File bukan gambar yang valid")); };
    img.src = url;
  });
}

/* ---------- Kamera langsung ---------- */
// Mengembalikan Blob foto, atau null bila dibatalkan. Melempar error "unsupported" bila kamera tidak tersedia.
async function cameraCapture() {
  if (!navigator.mediaDevices?.getUserMedia || !window.isSecureContext) throw new Error("unsupported");
  const md = modal({
    title: "Ambil Foto",
    body: `<div class="cam"><video playsinline autoplay muted></video><img alt="Hasil foto" hidden><div class="cam-guide"></div><div class="cam-msg">Membuka kamera…</div></div>
      <p class="muted" style="font-size:12.5px;margin:10px 0 0;text-align:center">Posisikan wajah murid di dalam lingkaran.</p>`,
    foot: `<button class="btn btn-ghost left" data-flip hidden>${ic("refresh")}Ganti kamera</button>
      <button class="btn btn-ghost" data-retake hidden>${ic("refresh")}Ulangi</button>
      <button class="btn btn-primary" data-snap disabled>${ic("camera")}Ambil foto</button>
      <button class="btn btn-primary" data-use hidden>${ic("check")}Gunakan foto</button>`,
  });
  const video = $("video", md), img = $("img", md), msg = $(".cam-msg", md), guide = $(".cam-guide", md);
  const bFlip = $("[data-flip]", md), bRetake = $("[data-retake]", md), bSnap = $("[data-snap]", md), bUse = $("[data-use]", md);
  let stream = null, facing = "environment", mirror = false, shot = null;
  const stop = () => { stream?.getTracks().forEach((t) => t.stop()); stream = null; };
  const live = (on) => {
    video.hidden = !on; guide.hidden = !on; img.hidden = on;
    bSnap.hidden = !on; bRetake.hidden = on; bUse.hidden = on;
  };
  async function start() {
    stop(); live(true); bSnap.disabled = true;
    msg.hidden = false; msg.textContent = "Membuka kamera…";
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 1280 } }, audio: false });
      if (!md.isConnected) return stop();
      video.srcObject = stream;
      await video.play();
      mirror = stream.getVideoTracks()[0]?.getSettings().facingMode !== "environment";
      video.classList.toggle("mirror", mirror);
      msg.hidden = true; bSnap.disabled = false;
      const cams = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === "videoinput");
      bFlip.hidden = cams.length < 2;
    } catch (e) {
      msg.textContent = e.name === "NotAllowedError"
        ? "Izin kamera ditolak. Izinkan akses kamera di pengaturan browser, atau tutup lalu pakai tombol Pilih foto."
        : "Kamera tidak dapat dibuka. Tutup lalu pakai tombol Pilih foto.";
    }
  }
  return new Promise((resolve) => {
    let result = null;
    md.onclose = () => { stop(); resolve(result); };
    bSnap.onclick = () => withBusy(bSnap, async () => {
      shot = await toWebp(video, video.videoWidth, video.videoHeight, { mirror });
      img.src = URL.createObjectURL(shot);
      stop(); live(false); bFlip.hidden = true;
    });
    bRetake.onclick = start;
    bFlip.onclick = () => { facing = facing === "user" ? "environment" : "user"; start(); };
    bUse.onclick = () => { result = shot; md.close(); };
    start();
  });
}

/* =============================================================
   SHELL
   ============================================================= */
const ROUTES = {
  dashboard: { title: "Dashboard", sub: "Ringkasan kehadiran murid", icon: "dashboard", view: viewDashboard },
  murid: { title: "Data Murid", sub: "Tambah, ubah, hapus, dan cari murid", icon: "users", view: viewMurid },
  presensi: { title: "Presensi", sub: "Klik nomor pertemuan untuk mengabsen", icon: "presensi", view: viewPresensi },
  rekap: { title: "Rekap Presensi", sub: "Riwayat & persentase kehadiran", icon: "rekap", view: viewRekap },
  pengaturan: { title: "Pengaturan", sub: "Kelas, jumlah pertemuan, dan data", icon: "settings", view: viewPengaturan },
};

async function startApp() {
  const t0 = performance.now();
  let err = null;
  try { await DB.init(); await loadAll(); }
  catch (e) { console.error(e); err = e; }
  // splash tampil minimal ~2,2 detik agar animasi logo terlihat utuh
  await new Promise((r) => setTimeout(r, Math.max(0, 2200 - (performance.now() - t0))));
  if (err) {
    $("#root").innerHTML = `<div class="login-wrap"><div class="login-card glass"><div class="empty">${ic("alert")}<b>Gagal memuat data</b>${esc(err.message)}<br><button class="btn btn-primary" onclick="location.reload()">Coba lagi</button></div></div></div>`;
  } else {
    renderShell();
    if (!location.hash) location.hash = "#dashboard";
    else route();
  }
  hideSplash();
}
function hideSplash() {
  const sp = $("#splash");
  if (!sp) return;
  $(".splash-bar", sp)?.classList.add("done");
  setTimeout(() => {
    sp.classList.add("hide");
    document.body.classList.remove("splashing");
    setTimeout(() => sp.remove(), 800);
  }, 350);
}

function renderShell() {
  $("#root").innerHTML = `
  <div class="app" id="app">
    <aside class="sidebar glass" id="sidebar">
      <div class="brand">
        <img src="assets/logo-lentera.png" alt="Logo Lentera">
        <div><b>Gubuk Lentera</b><small>Presensi Bimbel<br>Lentera Agent Susukan I</small></div>
      </div>
      <nav class="nav">
        ${Object.entries(ROUTES).map(([k, r]) => `<a href="#${k}" data-route="${k}">${ic(r.icon)}<span>${r.title}</span></a>`).join("")}
      </nav>
      <div class="side-foot">
        <div class="kkn"><img src="assets/logo-uny.png" alt="Logo UNY"><span><b>KKN Kependidikan UNY 2026</b><br>Lentera Agent Susukan I</span></div>
      </div>
    </aside>
    <div class="scrim" data-action="closeNav"></div>
    <main class="main">
      <header class="topbar glass">
        <button class="icon-btn menu-btn" data-action="openNav" aria-label="Buka menu">${ic("menu")}</button>
        <div class="grow"><h2 id="pgTitle"></h2><div class="sub" id="pgSub"></div></div>
        <span class="mode-badge ${DB.mode === "supabase" ? "sb" : ""}" title="Sumber data">${DB.mode === "supabase" ? "Supabase" : "Mode lokal"}</span>
        <div class="today">${ic("calendar")}${fmtLong(toISO(new Date()))}</div>
      </header>
      <div id="view"></div>
      <p class="footer-note">© 2026 Gubuk Lentera · Lentera Agent Susukan I — KKN Kependidikan Universitas Negeri Yogyakarta</p>
    </main>
  </div>`;
}

let currentRoute = null;
function route() {
  let key = location.hash.slice(1) || "dashboard";
  if (!ROUTES[key]) key = "dashboard";
  if (S.dirty && currentRoute === "presensi" && key !== "presensi") {
    if (!confirm("Perubahan presensi belum disimpan. Tinggalkan halaman?")) { location.hash = "#presensi"; return; }
    S.dirty = false;
  }
  currentRoute = key;
  const r = ROUTES[key];
  $("#pgTitle").textContent = r.title;
  $("#pgSub").textContent = r.sub;
  $$(".nav a").forEach((a) => a.classList.toggle("active", a.dataset.route === key));
  $("#app").classList.remove("nav-open");
  document.title = `${r.title} · Gubuk Lentera`;
  render();
  window.scrollTo({ top: 0 });
}
const render = () => { const v = $("#view"); if (v && currentRoute) v.innerHTML = ROUTES[currentRoute].view(); afterRender[currentRoute]?.(); };
const afterRender = {};
window.addEventListener("hashchange", () => { if ($("#app")) route(); });
window.addEventListener("beforeunload", (e) => { if (S.dirty) { e.preventDefault(); e.returnValue = ""; } });

/* ---------- Delegasi aksi ---------- */
const actions = {};
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el || el.closest(".modal-wrap")) return;
  const fn = actions[el.dataset.action];
  if (fn) { e.preventDefault(); fn(el, e); }
});
actions.openNav = () => $("#app").classList.add("nav-open");
actions.closeNav = () => $("#app").classList.remove("nav-open");
actions.go = (el) => { location.hash = "#" + el.dataset.to; };

/* =============================================================
   DASHBOARD
   ============================================================= */
function viewDashboard() {
  const total = S.presensi.length;
  const c = countStatus(S.presensi);
  const rate = pct(c.hadir, total);
  const terlaksana = S.pertemuan.filter((p) => S.presByPert.has(p.id)).length;
  const k = curKelas();

  // grafik per pertemuan untuk kelas terpilih
  let chart = `<div class="empty">${ic("layers")}<b>Belum ada kelas</b>Tambahkan murid dan tuliskan kelasnya — kelas dibuat otomatis.</div>`;
  if (k) {
    const bars = [], xs = [];
    for (let n = 1; n <= k.jumlah_pertemuan; n++) {
      const p = pertAt(k.id, n);
      const rec = p ? S.presByPert.get(p.id) || [] : [];
      const r = pct(countStatus(rec).hadir, rec.length);
      const title = p ? `Pertemuan ${n} · ${fmtD(p.tanggal)} · ${rec.length ? r + "% hadir" : "belum diabsen"}` : `Pertemuan ${n} · belum dijadwalkan`;
      bars.push(rec.length
        ? `<div class="bar" title="${esc(title)}"><em>${r}%</em><i style="height:${Math.max(r, 3)}%"></i></div>`
        : `<div class="bar none" title="${esc(title)}"><em>&nbsp;</em><i style="height:8%"></i></div>`);
      xs.push(`<span>${n}</span>`);
    }
    chart = `<div class="bars">${bars.join("")}</div><div class="bar-x">${xs.join("")}</div>`;
  }

  // donut komposisi
  let acc = 0;
  const stops = STATUS_KEYS.map((s) => { const a = acc; acc += total ? (c[s] / total) * 360 : 0; return `${STATUS[s].color} ${a}deg ${acc}deg`; });
  const donutBg = total ? `conic-gradient(${stops.join(",")})` : "conic-gradient(#e7eed6 0 360deg)";

  // terbaru & perlu perhatian
  const recent = [...S.pertemuan].sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 5);
  const attention = S.murid
    .map((m) => { const r = S.presByMurid.get(m.id) || []; return { m, n: r.length, rate: pct(countStatus(r).hadir, r.length) }; })
    .filter((x) => x.n > 0 && x.rate < 75).sort((a, b) => a.rate - b.rate).slice(0, 5);

  const hour = new Date().getHours();
  const salam = hour < 11 ? "Selamat pagi" : hour < 15 ? "Selamat siang" : hour < 18 ? "Selamat sore" : "Selamat malam";

  return `
  <div class="stack">
    <section class="hero">
      <h1>${salam}, Kakak Pengajar!</h1>
      <p>Selamat datang di sistem presensi bimbingan belajar <b>Gubuk Lentera</b>. Pantau kehadiran murid dan isi presensi setiap pertemuan dengan mudah.</p>
      <div class="actions">
        <button class="btn btn-light" data-action="go" data-to="presensi">${ic("presensi")}Isi Presensi</button>
        <button class="btn btn-outline" data-action="addMurid">${ic("plus")}Tambah Murid</button>
      </div>
      <img class="lantern" src="assets/logo-lentera.png" alt="">
    </section>

    <section class="stats">
      <div class="stat glass"><div class="ico">${ic("users", "ic-lg")}</div><div><b>${S.murid.length}</b><span>Total Murid</span></div></div>
      <div class="stat glass"><div class="ico b">${ic("layers", "ic-lg")}</div><div><b>${S.kelas.length}</b><span>Kelas</span></div></div>
      <div class="stat glass"><div class="ico y">${ic("calendar", "ic-lg")}</div><div><b>${terlaksana}</b><span>Pertemuan Terlaksana</span></div></div>
      <div class="stat glass"><div class="ico">${ic("trend", "ic-lg")}</div><div><b>${rate}%</b><span>Rata-rata Kehadiran</span></div></div>
    </section>

    <div class="grid-2">
      <section class="card glass">
        <div class="card-h"><div class="grow"><h3>Kehadiran per Pertemuan</h3><p>Persentase murid hadir di setiap pertemuan</p></div>
          ${S.kelas.length ? `<select class="select" style="width:auto" data-change="dashKelas">${S.kelas.map((x) => `<option value="${x.id}" ${x.id === S.kelasId ? "selected" : ""}>${esc(x.nama)}</option>`).join("")}</select>` : ""}
        </div>
        ${chart}
      </section>
      <section class="card glass">
        <div class="card-h"><div class="grow"><h3>Komposisi Status</h3><p>Seluruh data presensi</p></div></div>
        <div class="donut-wrap">
          <div class="donut" style="background:${donutBg}"><div class="c"><b>${rate}%</b><small>hadir</small></div></div>
          <div class="legend">${STATUS_KEYS.map((s) => `<div><i style="background:${STATUS[s].color}"></i>${STATUS[s].label}<b>${c[s]}</b></div>`).join("")}</div>
        </div>
      </section>
    </div>

    <div class="grid-2b">
      <section class="card glass">
        <div class="card-h"><div class="grow"><h3>Pertemuan Terbaru</h3></div><button class="btn btn-ghost btn-sm" data-action="go" data-to="rekap">Lihat rekap</button></div>
        ${recent.length ? `<div class="list">${recent.map((p) => {
          const rec = S.presByPert.get(p.id) || []; const cc = countStatus(rec);
          return `<div class="list-item"><div class="num-badge">${p.nomor}</div><div class="grow"><b>${esc(kelasById(p.kelas_id)?.nama || "-")} · Pertemuan ${p.nomor}</b><small>${fmtLong(p.tanggal)}${p.materi ? " · " + esc(p.materi) : ""}</small></div>
          ${rec.length ? `<span class="pill hadir">${cc.hadir}/${rec.length} hadir</span>` : `<span class="pill muted">Belum diabsen</span>`}</div>`;
        }).join("")}</div>` : `<div class="empty">${ic("calendar")}<b>Belum ada pertemuan</b>Mulai dari menu Presensi.</div>`}
      </section>
      <section class="card glass">
        <div class="card-h"><div class="grow"><h3>Perlu Perhatian</h3><p>Murid dengan kehadiran di bawah 75%</p></div></div>
        ${attention.length ? `<div class="list">${attention.map((x) => `<div class="list-item">${avatar(x.m)}<div class="grow"><b>${esc(x.m.nama)}</b><small>${esc(kelasById(x.m.kelas_id)?.nama || "Tanpa kelas")} · ${x.n} pertemuan tercatat</small></div><span class="pill ${x.rate < 50 ? "alpa" : "sakit"}">${x.rate}%</span></div>`).join("")}</div>`
          : `<div class="empty">${ic("check")}<b>Semua baik</b>Belum ada murid dengan kehadiran rendah.</div>`}
      </section>
    </div>
  </div>`;
}
document.addEventListener("change", (e) => {
  const el = e.target.closest("[data-change]");
  if (!el || el.closest(".modal-wrap")) return;
  const k = el.dataset.change;
  if (k === "dashKelas" || k === "rekapKelas") { setKelas(el.value); render(); }
  if (k === "muridKelas") { S.muridKelas = el.value; renderMuridList(); }
});

/* =============================================================
   DATA MURID
   ============================================================= */
function viewMurid() {
  return `
  <section class="card glass">
    <div class="card-h">
      <div class="grow"><h3>Daftar Murid</h3><p>Murid yang ditambahkan otomatis muncul di daftar presensi kelasnya.</p></div>
      <button class="btn btn-primary" data-action="addMurid">${ic("plus")}Tambah Murid</button>
    </div>
    <div class="toolbar" style="margin-bottom:14px">
      <label class="search"><span class="sr-only">Cari murid</span>${ic("search")}<input class="input" id="muridQ" placeholder="Cari nama, sekolah, orang tua, atau no. HP…" value="${esc(S.muridQ)}"></label>
      <select class="select" data-change="muridKelas" aria-label="Filter kelas">
        <option value="">Semua kelas</option>
        ${S.kelas.map((k) => `<option value="${k.id}" ${S.muridKelas === k.id ? "selected" : ""}>${esc(k.nama)}</option>`).join("")}
        <option value="__none" ${S.muridKelas === "__none" ? "selected" : ""}>Tanpa kelas</option>
      </select>
    </div>
    <div id="muridList"></div>
  </section>`;
}
afterRender.murid = () => {
  renderMuridList();
  $("#muridQ").addEventListener("input", (e) => { S.muridQ = e.target.value; renderMuridList(); });
};
function renderMuridList() {
  const q = S.muridQ.trim().toLowerCase();
  const list = S.murid.filter((m) => {
    if (S.muridKelas === "__none" && m.kelas_id) return false;
    if (S.muridKelas && S.muridKelas !== "__none" && m.kelas_id !== S.muridKelas) return false;
    if (!q) return true;
    return [m.nama, m.sekolah, m.nama_ortu, m.no_hp, m.alamat].some((v) => String(v || "").toLowerCase().includes(q));
  });
  const box = $("#muridList");
  if (!box) return;
  if (!S.murid.length) {
    box.innerHTML = `<div class="empty">${ic("users")}<b>Belum ada murid</b>Tambahkan murid pertama Anda.<br><button class="btn btn-primary" data-action="addMurid">${ic("plus")}Tambah Murid</button></div>`;
    return;
  }
  if (!list.length) { box.innerHTML = `<div class="empty">${ic("search")}<b>Tidak ditemukan</b>Coba kata kunci lain.</div>`; return; }
  box.innerHTML = `
  <div class="table-wrap"><table class="tbl tbl-cards">
    <thead><tr><th>Murid</th><th>Kelas</th><th>No. HP</th><th>Orang Tua</th><th>Kehadiran</th><th></th></tr></thead>
    <tbody>${list.map((m) => {
      const r = S.presByMurid.get(m.id) || []; const rate = pct(countStatus(r).hadir, r.length);
      const wa = m.no_hp ? m.no_hp.replace(/\D/g, "").replace(/^0/, "62") : "";
      return `<tr>
        <td><div class="who">${avatar(m)}<div><b>${esc(m.nama)}</b><small>${m.jenis_kelamin === "L" ? "Laki-laki" : m.jenis_kelamin === "P" ? "Perempuan" : ""}${m.sekolah ? " · " + esc(m.sekolah) : ""}</small></div></div></td>
        <td data-l="Kelas">${m.kelas_id ? `<span class="pill hadir" style="background:var(--lime-100);color:var(--lime-700)">${esc(kelasById(m.kelas_id)?.nama || "-")}</span>` : `<span class="pill muted">Tanpa kelas</span>`}</td>
        <td data-l="No. HP" class="${m.no_hp ? "" : "hide-m"}">${m.no_hp ? `<a href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">${esc(m.no_hp)}</a>` : "-"}</td>
        <td data-l="Orang tua" class="${m.nama_ortu ? "" : "hide-m"}">${esc(m.nama_ortu || "-")}</td>
        <td data-l="Kehadiran">${r.length ? pctBar(rate) : `<span class="muted">Belum ada data</span>`}</td>
        <td><div class="actions">
          <button class="icon-btn" data-action="detailMurid" data-id="${m.id}" title="Detail" aria-label="Detail">${ic("eye")}</button>
          <button class="icon-btn" data-action="editMurid" data-id="${m.id}" title="Ubah" aria-label="Ubah">${ic("edit")}</button>
          <button class="icon-btn danger" data-action="delMurid" data-id="${m.id}" title="Hapus" aria-label="Hapus">${ic("trash")}</button>
        </div></td></tr>`;
    }).join("")}</tbody></table></div>
  <p class="muted" style="font-size:12.5px;margin:10px 0 0">Menampilkan ${list.length} dari ${S.murid.length} murid</p>`;
}
const pctBar = (r) => `<div class="pct"><span class="track"><i class="${r < 50 ? "low" : r < 75 ? "mid" : ""}" style="width:${r}%"></i></span><b>${r}%</b></div>`;

actions.addMurid = () => muridForm(null);
actions.editMurid = (el) => muridForm(S.murid.find((m) => m.id === el.dataset.id));
actions.delMurid = async (el) => {
  const m = S.murid.find((x) => x.id === el.dataset.id);
  if (!m) return;
  if (!(await confirmBox(`Hapus murid <b>${esc(m.nama)}</b>? Seluruh data presensinya juga akan terhapus.`, { ok: "Hapus" }))) return;
  await withBusy(null, async () => {
    await DB.remove("murid", m.id);
    await DB.removeFoto(m.foto_url);
    S.murid = S.murid.filter((x) => x.id !== m.id);
    S.presensi = S.presensi.filter((p) => p.murid_id !== m.id);
    reindex(); render();
    toast("Murid dihapus");
  });
};
actions.detailMurid = (el) => {
  const m = S.murid.find((x) => x.id === el.dataset.id);
  if (!m) return;
  const rec = S.presByMurid.get(m.id) || [];
  const c = countStatus(rec);
  const hist = rec.map((r) => ({ r, p: S.pertemuan.find((p) => p.id === r.pertemuan_id) })).filter((x) => x.p)
    .sort((a, b) => b.p.tanggal.localeCompare(a.p.tanggal));
  const md = modal({
    title: "Detail Murid", wide: true,
    body: `
      <div class="detail-top">${avatar(m)}<div><h4>${esc(m.nama)}</h4><span class="muted">${esc(kelasById(m.kelas_id)?.nama || "Tanpa kelas")}</span></div></div>
      <dl class="dl">
        <dt>Jenis kelamin</dt><dd>${m.jenis_kelamin === "L" ? "Laki-laki" : m.jenis_kelamin === "P" ? "Perempuan" : "-"}</dd>
        <dt>Tanggal lahir</dt><dd>${m.tanggal_lahir ? fmtD(m.tanggal_lahir) : "-"}</dd>
        <dt>Asal sekolah</dt><dd>${esc(m.sekolah || "-")}</dd>
        <dt>No. HP</dt><dd>${esc(m.no_hp || "-")}</dd>
        <dt>Orang tua/wali</dt><dd>${esc(m.nama_ortu || "-")}</dd>
        <dt>Alamat</dt><dd>${esc(m.alamat || "-")}</dd>
      </dl>
      <div class="mini-stats">${STATUS_KEYS.map((s) => `<div class="pill ${s}" style="display:block;border-radius:12px"><b>${c[s]}</b><span>${STATUS[s].label}</span></div>`).join("")}</div>
      <div class="kv"><span>Persentase kehadiran</span>${pctBar(pct(c.hadir, rec.length))}</div>
      <h4 class="mt" style="font-size:14px;margin-bottom:8px">Riwayat presensi</h4>
      ${hist.length ? `<div class="list">${hist.map(({ r, p }) => `<div class="list-item"><div class="num-badge" style="width:34px;height:34px;font-size:13px">${p.nomor}</div><div class="grow"><b>Pertemuan ${p.nomor}</b><small>${fmtLong(p.tanggal)}${r.keterangan ? " · " + esc(r.keterangan) : ""}</small></div><span class="pill ${r.status}"><span class="dot"></span>${STATUS[r.status].label}</span></div>`).join("")}</div>` : `<p class="muted">Belum ada riwayat presensi.</p>`}`,
    foot: `<button class="btn btn-ghost" data-close>Tutup</button><button class="btn btn-primary" data-edit>${ic("edit")}Ubah data</button>`,
  });
  $("[data-edit]", md).onclick = () => { md.close(); muridForm(m); };
};

function muridForm(m) {
  const isNew = !m;
  m = m || { kelas_id: S.muridKelas && S.muridKelas !== "__none" ? S.muridKelas : S.kelasId };
  let fotoBlob = null, fotoRemoved = false;
  const md = modal({
    title: isNew ? "Tambah Murid" : "Ubah Data Murid", wide: true,
    body: `
    <form id="muridForm" class="form-grid">
      <div class="full photo-pick">
        <label class="ph" title="Pilih foto">${m.foto_url ? `<img src="${esc(m.foto_url)}" alt="">` : ic("camera")}<input type="file" accept="image/*" hidden name="foto"></label>
        <input type="file" accept="image/*" capture="environment" hidden data-caminput>
        <div><b style="font-size:14px">Foto murid</b><div class="muted" style="font-size:12.5px;margin-bottom:8px">Opsional · otomatis dipotong persegi &amp; dikonversi ke WebP</div>
          <div class="btns"><button type="button" class="btn btn-primary btn-sm" data-cam>${ic("camera")}Kamera</button>
          <button type="button" class="btn btn-ghost btn-sm" data-pick>${ic("upload")}Pilih foto</button>
          <button type="button" class="btn btn-ghost btn-sm" data-rmfoto ${m.foto_url ? "" : "hidden"}>${ic("trash")}Hapus</button></div></div>
      </div>
      <label class="field full"><span>Nama lengkap *</span><input class="input" name="nama" required maxlength="100" value="${esc(m.nama || "")}" placeholder="cth. Ahmad Fauzi"></label>
      <label class="field"><span>Kelas *</span>
        <input class="input" name="kelas_nama" list="kelasOpts" required maxlength="60" autocomplete="off"
          value="${esc(kelasById(m.kelas_id)?.nama || "")}" placeholder="Ketik kelas, cth. Kelas 4 SD">
        <datalist id="kelasOpts">${S.kelas.map((k) => `<option value="${esc(k.nama)}"></option>`).join("")}</datalist>
        <small>Pilih yang sudah ada atau ketik nama baru — kelas baru dibuat otomatis.</small></label>
      <label class="field"><span>Jenis kelamin</span><select class="select" name="jenis_kelamin">
        <option value="">—</option><option value="L" ${m.jenis_kelamin === "L" ? "selected" : ""}>Laki-laki</option><option value="P" ${m.jenis_kelamin === "P" ? "selected" : ""}>Perempuan</option></select></label>
      <label class="field"><span>Tanggal lahir</span><input class="input" type="date" name="tanggal_lahir" value="${esc(m.tanggal_lahir || "")}"></label>
      <label class="field"><span>Asal sekolah / kelas sekolah</span><input class="input" name="sekolah" maxlength="100" value="${esc(m.sekolah || "")}" placeholder="cth. SDN Susukan 1 · Kelas 4"></label>
      <label class="field"><span>No. HP / WhatsApp</span><input class="input" name="no_hp" inputmode="tel" maxlength="20" value="${esc(m.no_hp || "")}" placeholder="08xxxxxxxxxx"></label>
      <label class="field"><span>Nama orang tua / wali</span><input class="input" name="nama_ortu" maxlength="100" value="${esc(m.nama_ortu || "")}"></label>
      <label class="field full"><span>Alamat</span><textarea class="textarea" name="alamat" maxlength="300">${esc(m.alamat || "")}</textarea></label>
    </form>`,
    foot: `<button class="btn btn-ghost" data-close>Batal</button><button class="btn btn-primary" data-save>${ic("check")}Simpan</button>`,
  });
  const f = $("#muridForm", md), file = $("input[type=file]", md), ph = $(".ph", md), rm = $("[data-rmfoto]", md);
  const camInput = $("[data-caminput]", md);
  const setFoto = (blob) => {
    fotoBlob = blob;
    ph.innerHTML = `<img src="${URL.createObjectURL(blob)}" alt="">`; ph.appendChild(file);
    rm.hidden = false; fotoRemoved = false;
  };
  const fromInput = (inp) => async () => {
    const fl = inp.files[0]; inp.value = "";
    if (!fl) return;
    try { setFoto(await compressImage(fl)); } catch (e) { toast(e.message, "err"); }
  };
  $("[data-pick]", md).onclick = () => file.click();
  file.onchange = fromInput(file);
  camInput.onchange = fromInput(camInput);
  $("[data-cam]", md).onclick = async () => {
    try { const b = await cameraCapture(); if (b) setFoto(b); }
    catch { camInput.click(); } // browser tanpa akses kamera langsung → kamera bawaan HP / pilih file
  };
  rm.onclick = () => { fotoBlob = null; fotoRemoved = true; ph.innerHTML = ic("camera"); ph.appendChild(file); rm.hidden = true; };
  f.onsubmit = (e) => { e.preventDefault(); $("[data-save]", md).click(); };
  $("[data-save]", md).onclick = (e) => {
    if (!f.reportValidity()) return;
    const fd = new FormData(f);
    const row = {};
    for (const k of ["nama", "jenis_kelamin", "tanggal_lahir", "sekolah", "no_hp", "nama_ortu", "alamat"]) {
      const v = String(fd.get(k) || "").trim();
      row[k] = v || null;
    }
    const kelasNama = String(fd.get("kelas_nama") || "").trim().replace(/\s+/g, " ");
    withBusy(e.currentTarget, async () => {
      const kelasBaru = await kelasByNama(kelasNama);
      row.kelas_id = kelasBaru.k.id;
      if (fotoBlob) row.foto_url = await DB.uploadFoto(fotoBlob);
      else if (fotoRemoved) row.foto_url = null;
      if ((fotoBlob || fotoRemoved) && m.foto_url) await DB.removeFoto(m.foto_url);
      if (isNew) S.murid.push(await DB.insert("murid", row));
      else Object.assign(S.murid.find((x) => x.id === m.id), await DB.update("murid", m.id, row));
      setKelas(row.kelas_id);
      reindex(); md.close(); render();
      toast(isNew ? `${row.nama} ditambahkan ke ${kelasBaru.k.nama} & otomatis masuk daftar presensi` : "Data murid diperbarui");
      if (kelasBaru.created) toast(`Kelas baru "${kelasBaru.k.nama}" dibuat (12 pertemuan, bisa diubah di Pengaturan)`);
    });
  };
}

/* Cari kelas berdasarkan nama (tidak peka huruf besar/kecil); buat otomatis bila belum ada. */
async function kelasByNama(nama) {
  const found = S.kelas.find((k) => k.nama.trim().toLowerCase() === nama.toLowerCase());
  if (found) return { k: found, created: false };
  const k = await DB.insert("kelas", { nama, jumlah_pertemuan: 12, keterangan: null });
  S.kelas.push(k);
  return { k, created: true };
}

/* =============================================================
   PRESENSI
   ============================================================= */
function pertState(k, n) {
  const p = pertAt(k.id, n);
  if (!p) return { p: null, cls: "", rec: [] };
  const rec = S.presByPert.get(p.id) || [];
  const ids = new Set(muridOf(k.id).map((m) => m.id));
  const filled = rec.filter((r) => ids.has(r.murid_id)).length;
  const cls = !rec.length ? "scheduled" : filled >= ids.size ? "done" : "partial";
  return { p, cls, rec };
}
function viewPresensi() {
  if (!S.kelas.length)
    return `<section class="card glass"><div class="empty">${ic("layers")}<b>Belum ada kelas</b>Tambahkan murid dan tuliskan kelasnya — kelas otomatis muncul di sini.<br><button class="btn btn-primary" data-action="addMurid">${ic("plus")}Tambah Murid</button></div></section>`;
  const k = curKelas();
  const sel = S.pertemuan.find((p) => p.id === S.selPertId && p.kelas_id === k.id);
  const nums = [];
  for (let n = 1; n <= k.jumlah_pertemuan; n++) {
    const { p, cls } = pertState(k, n);
    nums.push(`<button class="pnum ${cls} ${sel && p && sel.id === p.id ? "active" : ""}" data-action="pickPert" data-n="${n}" aria-label="Pertemuan ${n}">
      ${cls === "done" ? `<span class="flag">${ic("check")}</span>` : cls === "partial" ? `<span class="flag">${ic("alert")}</span>` : ""}
      <span class="n">${n}</span><span class="d">${p ? fmtShort(p.tanggal) : "Atur tanggal"}</span></button>`);
  }
  return `
  <div class="stack">
    <section class="card glass">
      <div class="card-h">
        <div class="grow"><h3>Tabel Presensi · ${esc(k.nama)}</h3><p>Klik nomor pertemuan → pilih tanggal di kalender → isi kehadiran murid.</p></div>
        ${S.kelas.length > 1 ? `<div class="kelas-tabs">${S.kelas.map((x) => `<button class="chip ${x.id === k.id ? "active" : ""}" data-action="pickKelas" data-id="${x.id}">${esc(x.nama)}</button>`).join("")}</div>` : ""}
      </div>
      <div class="pgrid">${nums.join("")}</div>
      <div class="plegend mt"><span><i></i>Belum dijadwalkan</span><span><i class="s"></i>Tanggal diatur</span><span><i class="p"></i>Sebagian terisi</span><span><i class="d"></i>Lengkap</span></div>
    </section>
    <section class="card glass" id="attPanel">${sel ? attPanel(k, sel) : `<div class="empty">${ic("presensi")}<b>Pilih pertemuan</b>Klik salah satu nomor pertemuan di atas untuk mulai mengabsen.</div>`}</section>
  </div>`;
}
actions.pickKelas = (el) => {
  if (S.dirty && !confirm("Perubahan presensi belum disimpan. Pindah kelas?")) return;
  setKelas(el.dataset.id); S.selPertId = null; S.dirty = false; render();
};
actions.pickPert = (el) => {
  const k = curKelas(), n = Number(el.dataset.n);
  if (S.dirty && S.selPertId !== pertAt(k.id, n)?.id && !confirm("Perubahan presensi belum disimpan. Buka pertemuan lain?")) return;
  dateModal(k, n);
};

/* ---- Popup kalender ---- */
function dateModal(k, n) {
  const p = pertAt(k.id, n);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let sel = p ? parseD(p.tanggal) : today;
  let vy = sel.getFullYear(), vm = sel.getMonth();
  const used = new Map(pertOf(k.id).filter((x) => x.nomor !== n).map((x) => [x.tanggal, x.nomor]));
  const yNow = today.getFullYear();

  const md = modal({
    title: `Atur Pertemuan ${n}`,
    body: `
    <p class="muted" style="margin:0 0 12px;font-size:13.5px">${esc(k.nama)} · pilih tanggal, bulan, dan tahun presensi.</p>
    <div class="cal">
      <div class="cal-h">
        <button type="button" class="icon-btn" data-nav="-1" aria-label="Bulan sebelumnya">${ic("chevL")}</button>
        <select class="select m" aria-label="Bulan">${BULAN.map((b, i) => `<option value="${i}">${b}</option>`).join("")}</select>
        <select class="select y" aria-label="Tahun"></select>
        <button type="button" class="icon-btn" data-nav="1" aria-label="Bulan berikutnya">${ic("chevR")}</button>
      </div>
      <div class="cal-w">${["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d) => `<span>${d}</span>`).join("")}</div>
      <div class="cal-d"></div>
      <div class="cal-quick"><button type="button" class="btn btn-ghost btn-sm" data-today>Hari ini</button></div>
      <div class="cal-sel">${ic("calendar")}<span>Tanggal presensi: <b id="calText"></b></span></div>
      <div class="cal-warn muted" style="font-size:12.5px;margin-top:8px"></div>
    </div>
    <label class="field mt"><span>Materi / catatan pertemuan (opsional)</span><input class="input" id="materi" maxlength="150" value="${esc(p?.materi || "")}" placeholder="cth. Matematika — Pecahan"></label>`,
    foot: `${p ? `<button class="btn btn-danger btn-sm left" data-del>${ic("trash")}Reset</button>` : ""}
      <button class="btn btn-ghost" data-close>Batal</button>
      <button class="btn btn-primary" data-save>${ic("check")}Simpan &amp; Buka Presensi</button>`,
  });
  const selM = $(".select.m", md), selY = $(".select.y", md), grid = $(".cal-d", md);
  const years = []; for (let y = Math.min(yNow - 3, sel.getFullYear()); y <= Math.max(yNow + 3, sel.getFullYear()); y++) years.push(y);
  selY.innerHTML = years.map((y) => `<option value="${y}">${y}</option>`).join("");

  function draw() {
    selM.value = vm; selY.value = vy;
    const first = new Date(vy, vm, 1), off = (first.getDay() + 6) % 7, days = new Date(vy, vm + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < off; i++) {
      const d = new Date(vy, vm, i - off + 1);
      cells.push(`<button type="button" class="out" data-d="${toISO(d)}">${d.getDate()}</button>`);
    }
    for (let d = 1; d <= days; d++) {
      const dt = new Date(vy, vm, d), iso = toISO(dt);
      const cls = [dt.getDay() === 0 ? "sun" : "", +dt === +today ? "today" : "", +dt === +sel ? "sel" : "", used.has(iso) ? "used" : ""].join(" ");
      cells.push(`<button type="button" class="${cls}" data-d="${iso}" ${used.has(iso) ? `title="Sudah dipakai pertemuan ${used.get(iso)}"` : ""}>${d}</button>`);
    }
    while (cells.length % 7) {
      const d = new Date(vy, vm + 1, cells.length - off - days + 1);
      cells.push(`<button type="button" class="out" data-d="${toISO(d)}">${d.getDate()}</button>`);
    }
    grid.innerHTML = cells.join("");
    $("#calText", md).textContent = fmtLong(toISO(sel));
    const u = used.get(toISO(sel));
    $(".cal-warn", md).innerHTML = u ? `⚠ Tanggal ini sudah dipakai oleh pertemuan ${u}.` : "";
  }
  draw();
  grid.onclick = (e) => {
    const b = e.target.closest("[data-d]"); if (!b) return;
    sel = parseD(b.dataset.d); vy = sel.getFullYear(); vm = sel.getMonth();
    if (!years.includes(vy)) { years.push(vy); years.sort(); selY.innerHTML = years.map((y) => `<option value="${y}">${y}</option>`).join(""); }
    draw();
  };
  $$("[data-nav]", md).forEach((b) => (b.onclick = () => {
    vm += Number(b.dataset.nav);
    if (vm < 0) { vm = 11; vy--; } if (vm > 11) { vm = 0; vy++; }
    if (!years.includes(vy)) { years.push(vy); years.sort(); selY.innerHTML = years.map((y) => `<option value="${y}">${y}</option>`).join(""); }
    draw();
  }));
  selM.onchange = () => { vm = Number(selM.value); draw(); };
  selY.onchange = () => { vy = Number(selY.value); draw(); };
  $("[data-today]", md).onclick = () => { sel = new Date(today); vy = sel.getFullYear(); vm = sel.getMonth(); draw(); };

  $("[data-save]", md).onclick = (e) => withBusy(e.currentTarget, async () => {
    const row = { kelas_id: k.id, nomor: n, tanggal: toISO(sel), materi: $("#materi", md).value.trim() || null };
    const [saved] = await DB.upsert("pertemuan", [row], ["kelas_id", "nomor"]);
    const i = S.pertemuan.findIndex((x) => x.id === saved.id);
    if (i >= 0) S.pertemuan[i] = saved; else S.pertemuan.push(saved);
    reindex();
    openAttendance(saved);
    md.close();
    toast(`Pertemuan ${n}: ${fmtLong(row.tanggal)}`);
  });
  $("[data-del]", md)?.addEventListener("click", async () => {
    if (!(await confirmBox(`Reset pertemuan ${n}? Tanggal dan seluruh data presensi pertemuan ini akan dihapus.`, { ok: "Reset" }))) return;
    await withBusy(null, async () => {
      await DB.remove("pertemuan", p.id);
      S.pertemuan = S.pertemuan.filter((x) => x.id !== p.id);
      S.presensi = S.presensi.filter((x) => x.pertemuan_id !== p.id);
      if (S.selPertId === p.id) { S.selPertId = null; S.dirty = false; }
      reindex(); md.close(); render(); toast(`Pertemuan ${n} direset`);
    });
  });
}

/* ---- Panel daftar murid untuk diabsen ---- */
function openAttendance(p) {
  const keepDraft = S.dirty && S.selPertId === p.id; // hanya ubah tanggal, jangan buang isian
  S.selPertId = p.id;
  if (!keepDraft) {
    S.draft = {};
    for (const r of S.presByPert.get(p.id) || []) S.draft[r.murid_id] = { status: r.status, keterangan: r.keterangan || "" };
    S.dirty = false;
  }
  render();
  setTimeout(() => $("#attPanel")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
}
function attPanel(k, p) {
  const list = muridOf(k.id);
  return `
  <div class="att-head">
    <div class="big">${p.nomor}</div>
    <div class="grow"><h3>Pertemuan ${p.nomor} · ${esc(k.nama)}</h3>
      <p>${ic("calendar")}${fmtLong(p.tanggal)}${p.materi ? ` · ${ic("book")}${esc(p.materi)}` : ""}</p></div>
    <button class="btn btn-ghost btn-sm" data-action="pickPert" data-n="${p.nomor}">${ic("edit")}Ubah tanggal</button>
  </div>
  ${list.length ? `
  <div class="att-sum">
    <div id="attSum" style="display:flex;gap:8px;flex-wrap:wrap"></div>
    <span class="grow"></span>
    <button class="btn btn-ghost btn-sm" data-action="allHadir">${ic("check")}Tandai semua hadir</button>
  </div>
  <div class="att-list">${list.map((m, i) => {
    const d = S.draft[m.id] || {};
    return `<div class="att-row ${d.status ? "" : "unset"}" data-mid="${m.id}">
      <span class="no">${i + 1}</span>${avatar(m)}
      <div class="nm"><b>${esc(m.nama)}</b><small>${esc(m.sekolah || "")}</small></div>
      <div class="seg" role="radiogroup" aria-label="Status ${esc(m.nama)}">${STATUS_KEYS.map((s) =>
        `<button type="button" class="${s} ${d.status === s ? "on" : ""}" data-action="setSt" data-st="${s}" role="radio" aria-checked="${d.status === s}">${STATUS[s].label}</button>`).join("")}</div>
      <input class="input ket" data-ket placeholder="Keterangan (opsional)" maxlength="120" value="${esc(d.keterangan || "")}">
    </div>`;
  }).join("")}</div>
  <div class="savebar glass" id="saveBar">
    <div class="grow" id="saveInfo"></div>
    <button class="btn btn-primary" data-action="saveAtt">${ic("check")}Simpan Presensi</button>
  </div>` : `<div class="empty">${ic("users")}<b>Belum ada murid di ${esc(k.nama)}</b>Tambahkan murid — mereka otomatis muncul di sini.<br><button class="btn btn-primary" data-action="addMurid">${ic("plus")}Tambah Murid</button></div>`}`;
}
function updateAttSummary() {
  const k = curKelas(); if (!k) return;
  const list = muridOf(k.id);
  const c = countStatus(list.map((m) => S.draft[m.id] || {}));
  const filled = list.filter((m) => S.draft[m.id]?.status).length;
  const sum = $("#attSum");
  if (sum) sum.innerHTML = STATUS_KEYS.map((s) => `<span class="pill ${s}"><span class="dot"></span>${STATUS[s].label} ${c[s]}</span>`).join("") + (filled < list.length ? `<span class="pill muted">Belum diisi ${list.length - filled}</span>` : "");
  const info = $("#saveInfo");
  if (info) info.innerHTML = S.dirty ? `<b>Ada perubahan belum disimpan</b> · ${filled}/${list.length} murid terisi` : `${filled}/${list.length} murid terisi${filled ? " · tersimpan" : ""}`;
  $("#saveBar")?.classList.toggle("dirty", S.dirty);
}
afterRender.presensi = () => {
  updateAttSummary();
  $$(".att-row [data-ket]").forEach((inp) => inp.addEventListener("input", () => {
    const id = inp.closest(".att-row").dataset.mid;
    S.draft[id] = { ...(S.draft[id] || {}), keterangan: inp.value };
    S.dirty = true; updateAttSummary();
  }));
};
actions.setSt = (el) => {
  const row = el.closest(".att-row"), id = row.dataset.mid, st = el.dataset.st;
  S.draft[id] = { ...(S.draft[id] || {}), status: st };
  $$(".seg button", row).forEach((b) => { const on = b.dataset.st === st; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); });
  row.classList.remove("unset");
  S.dirty = true; updateAttSummary();
};
actions.allHadir = () => {
  $$(".att-row").forEach((row) => {
    const id = row.dataset.mid;
    S.draft[id] = { ...(S.draft[id] || {}), status: "hadir" };
    $$(".seg button", row).forEach((b) => { const on = b.dataset.st === "hadir"; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); });
    row.classList.remove("unset");
  });
  S.dirty = true; updateAttSummary();
};
actions.saveAtt = (el) => {
  const k = curKelas(), pid = S.selPertId;
  const list = muridOf(k.id);
  const rows = list.filter((m) => S.draft[m.id]?.status).map((m) => ({
    pertemuan_id: pid, murid_id: m.id, status: S.draft[m.id].status,
    keterangan: (S.draft[m.id].keterangan || "").trim() || null, updated_at: new Date().toISOString(),
  }));
  if (!rows.length) { toast("Pilih status minimal satu murid", "err"); return; }
  withBusy(el, async () => {
    const saved = await DB.upsert("presensi", rows, ["pertemuan_id", "murid_id"]);
    for (const r of saved) {
      const i = S.presensi.findIndex((x) => x.pertemuan_id === r.pertemuan_id && x.murid_id === r.murid_id);
      if (i >= 0) S.presensi[i] = r; else S.presensi.push(r);
    }
    reindex();
    S.dirty = false;
    const left = list.length - rows.length;
    render();
    toast(left ? `Presensi tersimpan · ${left} murid belum diisi` : "Presensi tersimpan");
  });
};

/* =============================================================
   REKAP
   ============================================================= */
function viewRekap() {
  if (!S.kelas.length) return `<section class="card glass"><div class="empty">${ic("layers")}<b>Belum ada kelas</b></div></section>`;
  const k = curKelas();
  const list = muridOf(k.id);
  const cols = [];
  for (let n = 1; n <= k.jumlah_pertemuan; n++) cols.push({ n, p: pertAt(k.id, n) });
  const recMap = new Map(S.presensi.map((r) => [r.pertemuan_id + "|" + r.murid_id, r]));
  const rows = list.map((m) => {
    const cells = cols.map(({ p }) => (p ? recMap.get(p.id + "|" + m.id) : null));
    const c = countStatus(cells.filter(Boolean));
    const n = cells.filter(Boolean).length;
    return { m, cells, c, n, rate: pct(c.hadir, n) };
  });
  const allRec = rows.flatMap((r) => r.cells.filter(Boolean));
  const tc = countStatus(allRec);
  const done = cols.filter(({ p }) => p && S.presByPert.has(p.id)).length;

  return `
  <div class="stack">
    <section class="stats">
      <div class="stat glass"><div class="ico">${ic("users", "ic-lg")}</div><div><b>${list.length}</b><span>Murid di ${esc(k.nama)}</span></div></div>
      <div class="stat glass"><div class="ico y">${ic("calendar", "ic-lg")}</div><div><b>${done}/${k.jumlah_pertemuan}</b><span>Pertemuan terlaksana</span></div></div>
      <div class="stat glass"><div class="ico">${ic("trend", "ic-lg")}</div><div><b>${pct(tc.hadir, allRec.length)}%</b><span>Kehadiran kelas</span></div></div>
      <div class="stat glass"><div class="ico b">${ic("presensi", "ic-lg")}</div><div><b>${tc.izin + tc.sakit + tc.alpa}</b><span>Izin · Sakit · Alpa</span></div></div>
    </section>
    <section class="card glass">
      <div class="print-head"><h2>Rekap Presensi ${esc(k.nama)} — Gubuk Lentera</h2><p>Lentera Agent Susukan I · KKN Kependidikan UNY 2026 · dicetak ${fmtD(toISO(new Date()))}</p></div>
      <div class="card-h no-print">
        <div class="grow"><h3>Rekap ${esc(k.nama)}</h3><p>H = Hadir · I = Izin · S = Sakit · A = Alpa. Persentase dihitung dari pertemuan yang tercatat.</p></div>
        <select class="select" style="width:auto" data-change="rekapKelas" aria-label="Pilih kelas">${S.kelas.map((x) => `<option value="${x.id}" ${x.id === k.id ? "selected" : ""}>${esc(x.nama)}</option>`).join("")}</select>
        <button class="btn btn-ghost" data-action="exportCsv">${ic("download")}Excel (CSV)</button>
        <button class="btn btn-ghost" data-action="print">${ic("printer")}Cetak</button>
      </div>
      ${list.length ? `<div class="table-wrap"><table class="tbl rekap">
        <thead><tr><th class="sticky">Nama murid</th>${cols.map(({ n, p }) => `<th class="pc" title="${p ? esc(fmtLong(p.tanggal)) : "Belum dijadwalkan"}">P${n}<small>${p ? fmtD(p.tanggal, { day: "numeric", month: "numeric" }) : "–"}</small></th>`).join("")}
          <th class="pc">H</th><th class="pc">I</th><th class="pc">S</th><th class="pc">A</th><th>Kehadiran</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td class="sticky"><div class="who">${avatar(r.m)}<b>${esc(r.m.nama)}</b></div></td>
          ${r.cells.map((x) => `<td class="st">${x ? `<span class="cell ${x.status}" title="${STATUS[x.status].label}${x.keterangan ? " — " + esc(x.keterangan) : ""}">${STATUS[x.status].short}</span>` : `<span class="cell none">·</span>`}</td>`).join("")}
          <td class="st"><b>${r.c.hadir}</b></td><td class="st">${r.c.izin}</td><td class="st">${r.c.sakit}</td><td class="st">${r.c.alpa}</td>
          <td>${r.n ? pctBar(r.rate) : `<span class="muted">–</span>`}</td></tr>`).join("")}</tbody>
      </table></div>` : `<div class="empty">${ic("users")}<b>Belum ada murid di kelas ini</b></div>`}
    </section>
  </div>`;
}
actions.print = () => window.print();
actions.exportCsv = () => {
  const k = curKelas(); if (!k) return;
  const cols = []; for (let n = 1; n <= k.jumlah_pertemuan; n++) cols.push(pertAt(k.id, n));
  const recMap = new Map(S.presensi.map((r) => [r.pertemuan_id + "|" + r.murid_id, r]));
  const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const head = ["No", "Nama", ...cols.map((p, i) => `P${i + 1}${p ? " (" + p.tanggal + ")" : ""}`), "Hadir", "Izin", "Sakit", "Alpa", "% Hadir"];
  const lines = [head.map(q).join(";")];
  muridOf(k.id).forEach((m, i) => {
    const cells = cols.map((p) => (p ? recMap.get(p.id + "|" + m.id) : null));
    const c = countStatus(cells.filter(Boolean)), n = cells.filter(Boolean).length;
    lines.push([i + 1, m.nama, ...cells.map((x) => (x ? STATUS[x.status].short : "")), c.hadir, c.izin, c.sakit, c.alpa, pct(c.hadir, n) + "%"].map(q).join(";"));
  });
  download(`rekap-${k.nama.replace(/\W+/g, "-").toLowerCase()}-${toISO(new Date())}.csv`, "﻿" + lines.join("\r\n"), "text/csv;charset=utf-8");
};
function download(name, content, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/* =============================================================
   PENGATURAN
   ============================================================= */
function viewPengaturan() {
  return `
  <div class="stack">
    <section class="card glass">
      <div class="card-h"><div class="grow"><h3>Kelas & Jumlah Pertemuan</h3><p>Setiap kelas memiliki daftar murid dan nomor pertemuan sendiri.</p></div>
        <button class="btn btn-primary" data-action="addKelas">${ic("plus")}Tambah Kelas</button></div>
      ${S.kelas.length ? `<div class="table-wrap"><table class="tbl">
        <thead><tr><th>Nama kelas</th><th class="num">Jumlah pertemuan</th><th class="num">Terjadwal</th><th class="num">Murid</th><th></th></tr></thead>
        <tbody>${S.kelas.map((k) => `<tr><td><b>${esc(k.nama)}</b>${k.keterangan ? `<br><small class="muted">${esc(k.keterangan)}</small>` : ""}</td>
          <td class="num">${k.jumlah_pertemuan}</td><td class="num">${pertOf(k.id).length}</td><td class="num">${muridOf(k.id).length}</td>
          <td><div class="actions"><button class="icon-btn" data-action="editKelas" data-id="${k.id}" aria-label="Ubah">${ic("edit")}</button>
          <button class="icon-btn danger" data-action="delKelas" data-id="${k.id}" aria-label="Hapus">${ic("trash")}</button></div></td></tr>`).join("")}</tbody></table></div>`
        : `<div class="empty">${ic("layers")}<b>Belum ada kelas</b></div>`}
    </section>
    <section class="card glass">
      <div class="card-h"><div class="grow"><h3>Database</h3><p>Sumber penyimpanan data aplikasi.</p></div></div>
      <div class="kv"><span>Mode</span><b>${DB.mode === "supabase" ? "Supabase (online)" : "Lokal — tersimpan di browser ini"}</b></div>
      <div class="kv"><span>Jumlah data</span><span>${S.murid.length} murid · ${S.pertemuan.length} pertemuan · ${S.presensi.length} presensi</span></div>
      ${DB.mode === "local" ? `<p class="muted" style="font-size:13px">Data mode lokal hanya ada di perangkat ini. Untuk dipakai bersama banyak perangkat, isi konfigurasi Supabase di <code>js/config.js</code> (lihat README).</p>` : ""}
      <div class="toolbar mt">
        <button class="btn btn-ghost" data-action="backup">${ic("download")}Unduh cadangan (JSON)</button>
        ${DB.mode === "local" ? `<button class="btn btn-ghost" data-action="restore">${ic("upload")}Pulihkan cadangan</button>
        <button class="btn btn-danger" data-action="resetLocal">${ic("trash")}Hapus semua data lokal</button>` : ""}
      </div>
    </section>
  </div>`;
}
actions.addKelas = () => kelasForm(null);
actions.editKelas = (el) => kelasForm(kelasById(el.dataset.id));
actions.delKelas = async (el) => {
  const k = kelasById(el.dataset.id); if (!k) return;
  if (!(await confirmBox(`Hapus kelas <b>${esc(k.nama)}</b>? Semua pertemuan & presensinya ikut terhapus. Murid tetap ada namun menjadi "tanpa kelas".`, { ok: "Hapus kelas" }))) return;
  await withBusy(null, async () => { await DB.remove("kelas", k.id); await loadAll(); render(); toast("Kelas dihapus"); });
};
function kelasForm(k) {
  const isNew = !k;
  const md = modal({
    title: isNew ? "Tambah Kelas" : "Ubah Kelas",
    body: `<form id="kForm" style="display:grid;gap:14px">
      <label class="field"><span>Nama kelas *</span><input class="input" name="nama" required maxlength="60" value="${esc(k?.nama || "")}" placeholder="cth. Kelas SD 4–6"></label>
      <label class="field"><span>Jumlah pertemuan *</span><input class="input" type="number" name="jumlah_pertemuan" min="1" max="100" required value="${k?.jumlah_pertemuan || 12}"><small>Nomor 1 sampai jumlah ini akan tampil di halaman Presensi.</small></label>
      <label class="field"><span>Keterangan</span><input class="input" name="keterangan" maxlength="120" value="${esc(k?.keterangan || "")}" placeholder="cth. Senin & Kamis, 15.30"></label></form>`,
    foot: `<button class="btn btn-ghost" data-close>Batal</button><button class="btn btn-primary" data-save>${ic("check")}Simpan</button>`,
  });
  const f = $("#kForm", md);
  f.onsubmit = (e) => { e.preventDefault(); $("[data-save]", md).click(); };
  $("[data-save]", md).onclick = (e) => {
    if (!f.reportValidity()) return;
    const row = { nama: f.nama.value.trim(), jumlah_pertemuan: Number(f.jumlah_pertemuan.value), keterangan: f.keterangan.value.trim() || null };
    if (!isNew) {
      const maxUsed = Math.max(0, ...pertOf(k.id).map((p) => p.nomor));
      if (row.jumlah_pertemuan < maxUsed) { toast(`Pertemuan ${maxUsed} sudah terisi. Reset dulu atau isi minimal ${maxUsed}.`, "err"); return; }
    }
    withBusy(e.currentTarget, async () => {
      if (isNew) { const r = await DB.insert("kelas", row); S.kelas.push(r); setKelas(r.id); }
      else Object.assign(k, await DB.update("kelas", k.id, row));
      reindex(); md.close(); render(); toast(isNew ? "Kelas ditambahkan" : "Kelas diperbarui");
    });
  };
}
actions.backup = () => {
  const data = DB.mode === "local" ? DB.exportLocal() : { kelas: S.kelas, murid: S.murid, pertemuan: S.pertemuan, presensi: S.presensi };
  download(`cadangan-gubuk-lentera-${toISO(new Date())}.json`, JSON.stringify(data, null, 2), "application/json");
};
actions.restore = () => {
  const inp = document.createElement("input"); inp.type = "file"; inp.accept = "application/json,.json";
  inp.onchange = async () => {
    const file = inp.files[0]; if (!file) return;
    if (!(await confirmBox("Pulihkan cadangan? Seluruh data lokal saat ini akan diganti.", { ok: "Pulihkan" }))) return;
    try { DB.importLocal(JSON.parse(await file.text())); toast("Cadangan dipulihkan"); setTimeout(() => location.reload(), 600); }
    catch (e) { toast(e.message || "File tidak valid", "err"); }
  };
  inp.click();
};
actions.resetLocal = async () => {
  if (!(await confirmBox("Hapus SEMUA data lokal (murid, kelas, presensi, akun)? Tindakan ini tidak bisa dibatalkan.", { ok: "Hapus semua" }))) return;
  DB.resetLocal(); location.hash = ""; location.reload();
};

/* =============================================================
   MULAI — splash screen → langsung ke aplikasi
   ============================================================= */
startApp();
