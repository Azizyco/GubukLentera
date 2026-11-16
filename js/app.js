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
const DEFAULT_PERTEMUAN = 12;
const S = {
  kelas: [], murid: [], pm: [],          // pm = pertemuan_murid (pertemuan milik tiap murid)
  pmByMurid: new Map(),
  muridId: pref.get("murid", null),      // murid terpilih di halaman Presensi
  presKelas: pref.get("presKelas", ""), presQ: "",
  dashKelas: "", rekapKelas: pref.get("rekapKelas", ""),
  muridQ: "", muridKelas: "",
};

function reindex() {
  S.pmByMurid = new Map();
  for (const r of S.pm) {
    if (!S.pmByMurid.has(r.murid_id)) S.pmByMurid.set(r.murid_id, []);
    S.pmByMurid.get(r.murid_id).push(r);
  }
  for (const a of S.pmByMurid.values()) a.sort((x, y) => x.nomor - y.nomor);
  S.kelas.sort(byNama);
  S.murid.sort(byNama);
  for (const k of ["presKelas", "rekapKelas", "dashKelas", "muridKelas"])
    if (S[k] && S[k] !== "__none" && !kelasById(S[k])) S[k] = "";
}
async function loadAll() {
  const [kelas, murid, pm] = await Promise.all(["kelas", "murid", "pertemuan_murid"].map((t) => DB.list(t)));
  Object.assign(S, { kelas, murid, pm });
  reindex();
}
const kelasById = (id) => S.kelas.find((k) => k.id === id);
const kelasNama = (m) => kelasById(m?.kelas_id)?.nama || "Tanpa kelas";
const muridById = (id) => S.murid.find((m) => m.id === id);
const muridIn = (kid) => (!kid ? S.murid : kid === "__none" ? S.murid.filter((m) => !m.kelas_id) : S.murid.filter((m) => m.kelas_id === kid));
const pmOf = (mid) => S.pmByMurid.get(mid) || [];
const pmAt = (mid, n) => pmOf(mid).find((r) => r.nomor === n);
const recOf = (mid) => pmOf(mid).filter((r) => r.status); // pertemuan yang sudah diabsen
const maxNomor = (mid) => Math.max(0, ...pmOf(mid).map((r) => r.nomor));
const jumlahOf = (m) => Math.max(Number(m.jumlah_pertemuan) || DEFAULT_PERTEMUAN, maxNomor(m.id));
function muridStat(m) {
  const rec = recOf(m.id), c = countStatus(rec);
  return { c, n: rec.length, rate: pct(c.hadir, rec.length), total: jumlahOf(m) };
}
const kelasSelect = (key, val, full = false) =>
  `<select class="select" style="${full ? "" : "width:auto"}" data-change="${key}" aria-label="Pilih kelas">
    <option value="">Semua kelas</option>
    ${S.kelas.map((k) => `<option value="${k.id}" ${k.id === val ? "selected" : ""}>${esc(k.nama)}</option>`).join("")}
    ${S.murid.some((m) => !m.kelas_id) ? `<option value="__none" ${val === "__none" ? "selected" : ""}>Tanpa kelas</option>` : ""}
  </select>`;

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
  presensi: { title: "Presensi", sub: "Pilih murid, lalu klik nomor pertemuannya", icon: "presensi", view: viewPresensi },
  rekap: { title: "Rekap Presensi", sub: "Riwayat & persentase kehadiran", icon: "rekap", view: viewRekap },
  pengaturan: { title: "Pengaturan", sub: "Kelas dan cadangan data", icon: "settings", view: viewPengaturan },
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
/* Nama kelas ditulis "kelas + sekolah", mis. "1 SDN Barongan" atau "A1 TK Insan Quantum". */
function parseKelas(nama) {
  const t = String(nama || "").trim().split(/\s+/).filter(Boolean);
  if (!t.length) return { kelas: "-", sekolah: "Tanpa kelas" };
  const i = t[0].toLowerCase() === "kelas" && t.length > 1 ? 1 : 0; // dukung juga "Kelas 4 SDN ..."
  return { kelas: t[i], sekolah: t.slice(i + 1).join(" ") || "Sekolah belum ditulis" };
}
const SCHOOL_COLORS = ["#74a01c", "#2f7fd8", "#d99206", "#14a3a3", "#8e5cd9", "#e0673f", "#d9488f", "#7d8a6a"];
function komposisi() {
  const map = new Map();
  for (const m of S.murid) {
    const k = kelasById(m.kelas_id);
    const { kelas, sekolah } = k ? parseKelas(k.nama) : { kelas: "-", sekolah: "Tanpa kelas" };
    const key = sekolah.toLowerCase();
    if (!map.has(key)) map.set(key, { nama: sekolah, n: 0, kelas: new Map() });
    const g = map.get(key);
    g.n++;
    g.kelas.set(kelas, (g.kelas.get(kelas) || 0) + 1);
  }
  const groups = [...map.values()].sort((a, b) => b.n - a.n || a.nama.localeCompare(b.nama, "id"));
  groups.forEach((g, i) => { g.color = SCHOOL_COLORS[Math.min(i, SCHOOL_COLORS.length - 1)]; });
  return groups;
}

function viewDashboard() {
  const today = toISO(new Date());
  const totalRec = S.pm.filter((r) => r.status).length;
  const todayRec = S.pm.filter((r) => r.tanggal === today && r.status);
  const hadirHariIni = todayRec.filter((r) => r.status === "hadir").length;

  // Peringkat: murid dengan jumlah "Hadir" terbanyak
  const rank = muridIn(S.dashKelas).map((m) => ({ m, h: countStatus(recOf(m.id)).hadir, n: recOf(m.id).length }))
    .filter((x) => x.h > 0).sort((a, b) => b.h - a.h || a.m.nama.localeCompare(b.m.nama, "id")).slice(0, 10);
  const maxH = rank[0]?.h || 1;
  let pos = 0, prev = null;
  rank.forEach((x, i) => { if (x.h !== prev) { pos = i + 1; prev = x.h; } x.pos = pos; });

  // Komposisi murid per sekolah & kelas
  const groups = komposisi();
  const totalM = S.murid.length;
  let acc = 0;
  const stops = groups.map((g) => { const a = acc; acc += (g.n / totalM) * 360; return `${g.color} ${a}deg ${acc}deg`; });
  const donutBg = totalM ? `conic-gradient(${stops.join(",")})` : "conic-gradient(#e7eed6 0 360deg)";

  const recent = [...S.pm].sort((a, b) => b.tanggal.localeCompare(a.tanggal) || String(b.updated_at).localeCompare(String(a.updated_at))).slice(0, 6);
  const hour = new Date().getHours();
  const salam = hour < 11 ? "Selamat pagi" : hour < 15 ? "Selamat siang" : hour < 18 ? "Selamat sore" : "Selamat malam";

  return `
  <div class="stack">
    <section class="hero">
      <h1>${salam}, Kakak Pengajar!</h1>
      <p>Selamat datang di sistem presensi bimbingan belajar <b>Gubuk Lentera</b>. Setiap murid punya jadwal pertemuannya sendiri — pilih murid, lalu klik nomor pertemuannya.</p>
      <div class="actions">
        <button class="btn btn-light" data-action="go" data-to="presensi">${ic("presensi")}Isi Presensi</button>
        <button class="btn btn-outline" data-action="addMurid">${ic("plus")}Tambah Murid</button>
      </div>
      <img class="lantern" src="assets/logo-lentera.png" alt="">
    </section>

    <section class="stats">
      <div class="stat glass"><div class="ico">${ic("users", "ic-lg")}</div><div><b>${S.murid.length}</b><span>Total Murid</span></div></div>
      <div class="stat glass"><div class="ico b">${ic("layers", "ic-lg")}</div><div><b>${S.kelas.length}</b><span>Kelas · ${groups.filter((g) => g.nama !== "Tanpa kelas").length} sekolah</span></div></div>
      <div class="stat glass"><div class="ico y">${ic("calendar", "ic-lg")}</div><div><b>${totalRec}</b><span>Pertemuan Tercatat</span></div></div>
      <div class="stat glass"><div class="ico">${ic("check", "ic-lg")}</div><div><b>${hadirHariIni}</b><span>Hadir Hari Ini${todayRec.length > hadirHariIni ? ` · dari ${todayRec.length} tercatat` : ""}</span></div></div>
    </section>

    <div class="grid-2">
      <section class="card glass">
        <div class="card-h"><div class="grow"><h3>Kehadiran Terbanyak</h3><p>Murid dengan jumlah hadir terbanyak, diurutkan dari yang teratas</p></div>
          ${S.kelas.length ? kelasSelect("dashKelas", S.dashKelas) : ""}
        </div>
        ${rank.length ? `<div class="rank">${rank.map((x) => `
          <button class="rank-row" data-action="openPresensi" data-id="${x.m.id}">
            <span class="rank-no ${x.pos <= 3 ? "top" + x.pos : ""}">${x.pos}</span>
            ${avatar(x.m)}
            <span class="grow"><b>${esc(x.m.nama)}</b><small>${esc(kelasNama(x.m))}</small>
              <span class="rank-bar"><i style="width:${Math.round((x.h / maxH) * 100)}%"></i></span></span>
            <span class="rank-val"><b>${x.h}×</b><small>hadir</small></span>
          </button>`).join("")}</div>`
          : `<div class="empty">${ic("trend")}<b>Belum ada data hadir</b>Peringkat muncul setelah presensi diisi.</div>`}
      </section>
      <section class="card glass">
        <div class="card-h"><div class="grow"><h3>Komposisi Murid</h3><p>Berdasarkan asal sekolah & kelas</p></div></div>
        ${totalM ? `
        <div class="donut-wrap">
          <div class="donut" style="background:${donutBg}"><div class="c"><b>${totalM}</b><small>murid</small></div></div>
          <div class="legend">${groups.map((g) => `<div><i style="background:${g.color}"></i><span class="lg-name">${esc(g.nama)}</span><b>${g.n}</b></div>`).join("")}</div>
        </div>
        <div class="komp">${groups.map((g) => `
          <div class="komp-g"><span class="komp-h"><i style="background:${g.color}"></i>${esc(g.nama)}</span>
            <span class="komp-k">${[...g.kelas.entries()].sort((a, b) => a[0].localeCompare(b[0], "id", { numeric: true }))
              .map(([k, n]) => `<span class="chip-s">${g.nama === "Tanpa kelas" ? "" : "Kelas "}${esc(k === "-" ? "–" : k)} <b>${n}</b></span>`).join("")}</span></div>`).join("")}</div>`
          : `<div class="empty">${ic("users")}<b>Belum ada murid</b></div>`}
      </section>
    </div>

    <section class="card glass">
      <div class="card-h"><div class="grow"><h3>Presensi Terbaru</h3></div><button class="btn btn-ghost btn-sm" data-action="go" data-to="rekap">Lihat rekap</button></div>
      ${recent.length ? `<div class="list">${recent.map((r) => {
        const m = muridById(r.murid_id); if (!m) return "";
        return `<button class="list-item click" data-action="openPresensi" data-id="${m.id}">${avatar(m)}<div class="grow"><b>${esc(m.nama)} · Pertemuan ${r.nomor}</b><small>${fmtLong(r.tanggal)} · ${esc(kelasNama(m))}${r.materi ? " · " + esc(r.materi) : ""}</small></div>
        ${r.status ? `<span class="pill ${r.status}"><span class="dot"></span>${STATUS[r.status].label}</span>` : `<span class="pill muted">Belum diabsen</span>`}</button>`;
      }).join("")}</div>` : `<div class="empty">${ic("calendar")}<b>Belum ada presensi</b>Mulai dari menu Presensi.</div>`}
    </section>
  </div>`;
}
document.addEventListener("change", (e) => {
  const el = e.target.closest("[data-change]");
  if (!el || el.closest(".modal-wrap")) return;
  const k = el.dataset.change;
  S[k] = el.value;
  if (k === "presKelas" || k === "rekapKelas") pref.set(k, el.value);
  if (k === "muridKelas") renderMuridList();
  else if (k === "presKelas") renderPresList();
  else render();
});
actions.openPresensi = (el) => {
  S.muridId = el.dataset.id; pref.set("murid", S.muridId);
  if (currentRoute === "presensi") render(); else location.hash = "#presensi";
};

/* =============================================================
   DATA MURID
   ============================================================= */
function viewMurid() {
  return `
  <section class="card glass">
    <div class="card-h">
      <div class="grow"><h3>Daftar Murid</h3><p>Setiap murid punya jumlah & jadwal pertemuannya sendiri.</p></div>
      <button class="btn btn-primary" data-action="addMurid">${ic("plus")}Tambah Murid</button>
    </div>
    <div class="toolbar" style="margin-bottom:14px">
      <label class="search"><span class="sr-only">Cari murid</span>${ic("search")}<input class="input" id="muridQ" placeholder="Cari nama, sekolah, orang tua, atau no. HP…" value="${esc(S.muridQ)}"></label>
      ${kelasSelect("muridKelas", S.muridKelas)}
    </div>
    <div id="muridList"></div>
  </section>`;
}
afterRender.murid = () => {
  renderMuridList();
  $("#muridQ").addEventListener("input", (e) => { S.muridQ = e.target.value; renderMuridList(); });
};
const matchQ = (m, q) => !q || [m.nama, m.sekolah, m.nama_ortu, m.no_hp, m.alamat, kelasNama(m)].some((v) => String(v || "").toLowerCase().includes(q));
function renderMuridList() {
  const box = $("#muridList");
  if (!box) return;
  const q = S.muridQ.trim().toLowerCase();
  const list = muridIn(S.muridKelas).filter((m) => matchQ(m, q));
  if (!S.murid.length) {
    box.innerHTML = `<div class="empty">${ic("users")}<b>Belum ada murid</b>Tambahkan murid pertama Anda.<br><button class="btn btn-primary" data-action="addMurid">${ic("plus")}Tambah Murid</button></div>`;
    return;
  }
  if (!list.length) { box.innerHTML = `<div class="empty">${ic("search")}<b>Tidak ditemukan</b>Coba kata kunci lain.</div>`; return; }
  box.innerHTML = `
  <div class="table-wrap"><table class="tbl tbl-cards">
    <thead><tr><th>Murid</th><th>Kelas</th><th>Pertemuan</th><th>No. HP</th><th>Kehadiran</th><th></th></tr></thead>
    <tbody>${list.map((m) => {
      const st = muridStat(m);
      const wa = m.no_hp ? m.no_hp.replace(/\D/g, "").replace(/^0/, "62") : "";
      return `<tr>
        <td><div class="who">${avatar(m)}<div><b>${esc(m.nama)}</b><small>${m.jenis_kelamin === "L" ? "Laki-laki" : m.jenis_kelamin === "P" ? "Perempuan" : ""}</small></div></div></td>
        <td data-l="Kelas">${m.kelas_id ? `<span class="pill" style="background:var(--lime-100);color:var(--lime-700)">${esc(kelasNama(m))}</span>` : `<span class="pill muted">Tanpa kelas</span>`}</td>
        <td data-l="Pertemuan"><b>${st.n}</b><span class="muted"> / ${st.total}</span></td>
        <td data-l="No. HP" class="${m.no_hp ? "" : "hide-m"}">${m.no_hp ? `<a href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">${esc(m.no_hp)}</a>` : "-"}</td>
        <td data-l="Kehadiran">${st.n ? pctBar(st.rate) : `<span class="muted">Belum ada data</span>`}</td>
        <td><div class="actions">
          <button class="icon-btn" data-action="openPresensi" data-id="${m.id}" title="Presensi" aria-label="Presensi">${ic("presensi")}</button>
          <button class="icon-btn" data-action="detailMurid" data-id="${m.id}" title="Detail" aria-label="Detail">${ic("eye")}</button>
          <button class="icon-btn" data-action="editMurid" data-id="${m.id}" title="Ubah" aria-label="Ubah">${ic("edit")}</button>
          <button class="icon-btn danger" data-action="delMurid" data-id="${m.id}" title="Hapus" aria-label="Hapus">${ic("trash")}</button>
        </div></td></tr>`;
    }).join("")}</tbody></table></div>
  <p class="muted" style="font-size:12.5px;margin:10px 0 0">Menampilkan ${list.length} dari ${S.murid.length} murid</p>`;
}
const pctBar = (r) => `<div class="pct"><span class="track"><i class="${r < 50 ? "low" : r < 75 ? "mid" : ""}" style="width:${r}%"></i></span><b>${r}%</b></div>`;

actions.addMurid = () => muridForm(null);
actions.editMurid = (el) => muridForm(muridById(el.dataset.id));
actions.delMurid = async (el) => {
  const m = muridById(el.dataset.id);
  if (!m) return;
  if (!(await confirmBox(`Hapus murid <b>${esc(m.nama)}</b>? Seluruh data pertemuan & presensinya juga akan terhapus.`, { ok: "Hapus" }))) return;
  await withBusy(null, async () => {
    await DB.remove("murid", m.id);
    await DB.removeFoto(m.foto_url);
    S.murid = S.murid.filter((x) => x.id !== m.id);
    S.pm = S.pm.filter((r) => r.murid_id !== m.id);
    reindex(); render();
    toast("Murid dihapus");
  });
};
actions.detailMurid = (el) => {
  const m = muridById(el.dataset.id);
  if (!m) return;
  const st = muridStat(m);
  const hist = [...pmOf(m.id)].sort((a, b) => b.nomor - a.nomor);
  const md = modal({
    title: "Detail Murid", wide: true,
    body: `
      <div class="detail-top">${avatar(m)}<div><h4>${esc(m.nama)}</h4><span class="muted">${esc(kelasNama(m))} · ${st.total} pertemuan</span></div></div>
      <dl class="dl">
        <dt>Jenis kelamin</dt><dd>${m.jenis_kelamin === "L" ? "Laki-laki" : m.jenis_kelamin === "P" ? "Perempuan" : "-"}</dd>
        <dt>Tanggal lahir</dt><dd>${m.tanggal_lahir ? fmtD(m.tanggal_lahir) : "-"}</dd>
        <dt>Kelas</dt><dd>${m.kelas_id ? esc(parseKelas(kelasNama(m)).kelas) : "-"}</dd>
        <dt>Asal sekolah</dt><dd>${m.kelas_id ? esc(parseKelas(kelasNama(m)).sekolah) : "-"}</dd>
        <dt>No. HP</dt><dd>${esc(m.no_hp || "-")}</dd>
        <dt>Orang tua/wali</dt><dd>${esc(m.nama_ortu || "-")}</dd>
        <dt>Alamat</dt><dd>${esc(m.alamat || "-")}</dd>
      </dl>
      <div class="mini-stats">${STATUS_KEYS.map((s) => `<div class="pill ${s}" style="display:block;border-radius:12px"><b>${st.c[s]}</b><span>${STATUS[s].label}</span></div>`).join("")}</div>
      <div class="kv"><span>Kehadiran (${st.n}/${st.total} pertemuan tercatat)</span>${pctBar(st.rate)}</div>
      <h4 class="mt" style="font-size:14px;margin-bottom:8px">Riwayat pertemuan</h4>
      ${hist.length ? `<div class="list">${hist.map((r) => histItem(r, false)).join("")}</div>` : `<p class="muted">Belum ada pertemuan.</p>`}`,
    foot: `<button class="btn btn-ghost" data-edit>${ic("edit")}Ubah data</button><button class="btn btn-primary" data-pres>${ic("presensi")}Buka presensi</button>`,
  });
  $("[data-edit]", md).onclick = () => { md.close(); muridForm(m); };
  $("[data-pres]", md).onclick = () => { md.close(); actions.openPresensi({ dataset: { id: m.id } }); };
};
const histItem = (r, clickable = true) => `
  <${clickable ? `button class="list-item click" data-action="pickPm" data-n="${r.nomor}"` : `div class="list-item"`}>
    <div class="num-badge" style="width:36px;height:36px;font-size:14px">${r.nomor}</div>
    <div class="grow"><b>Pertemuan ${r.nomor} · ${fmtLong(r.tanggal)}</b><small>${[r.materi, r.keterangan].filter(Boolean).map(esc).join(" · ") || "&nbsp;"}</small></div>
    ${r.status ? `<span class="pill ${r.status}"><span class="dot"></span>${STATUS[r.status].label}</span>` : `<span class="pill muted">Belum diabsen</span>`}
  </${clickable ? "button" : "div"}>`;

function muridForm(m) {
  const isNew = !m;
  const lastKelas = kelasById(S.muridKelas) || kelasById(S.presKelas);
  m = m || { kelas_id: lastKelas?.id || null, jumlah_pertemuan: Number(pref.get("jml", DEFAULT_PERTEMUAN)) || DEFAULT_PERTEMUAN };
  const minJml = isNew ? 1 : Math.max(1, maxNomor(m.id));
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
      <label class="field"><span>Kelas &amp; asal sekolah *</span>
        <input class="input" name="kelas_nama" list="kelasOpts" required maxlength="80" autocomplete="off"
          value="${esc(kelasById(m.kelas_id)?.nama || "")}" placeholder="cth. 1 SDN Barongan">
        <datalist id="kelasOpts">${S.kelas.map((k) => `<option value="${esc(k.nama)}"></option>`).join("")}</datalist>
        <small>Tulis kelas lalu nama sekolah, cth. <b>1 SDN Barongan</b> atau <b>A1 TK Insan Quantum</b>. Pilih yang sudah ada atau ketik baru.</small></label>
      <label class="field"><span>Jumlah pertemuan *</span>
        <input class="input" type="number" name="jumlah_pertemuan" required min="${minJml}" max="100" value="${jumlahOf(m.id ? m : { ...m, id: "" })}">
        <small>${isNew ? "Banyaknya pertemuan untuk murid ini (cth. paket 8× atau 12×)." : `Minimal ${minJml} karena pertemuan ke-${minJml} sudah terisi.`}</small></label>
      <label class="field"><span>Jenis kelamin</span><select class="select" name="jenis_kelamin">
        <option value="">—</option><option value="L" ${m.jenis_kelamin === "L" ? "selected" : ""}>Laki-laki</option><option value="P" ${m.jenis_kelamin === "P" ? "selected" : ""}>Perempuan</option></select></label>
      <label class="field"><span>Tanggal lahir</span><input class="input" type="date" name="tanggal_lahir" value="${esc(m.tanggal_lahir || "")}"></label>
      <label class="field"><span>No. HP / WhatsApp</span><input class="input" name="no_hp" inputmode="tel" maxlength="20" value="${esc(m.no_hp || "")}" placeholder="08xxxxxxxxxx"></label>
      <label class="field"><span>Nama orang tua / wali</span><input class="input" name="nama_ortu" maxlength="100" value="${esc(m.nama_ortu || "")}"></label>
      <label class="field full"><span>Alamat</span><textarea class="textarea" name="alamat" maxlength="300">${esc(m.alamat || "")}</textarea></label>
    </form>`,
    foot: `<button class="btn btn-ghost" data-close>Batal</button><button class="btn btn-primary" data-save>${ic("check")}Simpan</button>`,
  });
  const f = $("#muridForm", md), file = $("input[name=foto]", md), ph = $(".ph", md), rm = $("[data-rmfoto]", md);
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
    for (const k of ["nama", "jenis_kelamin", "tanggal_lahir", "no_hp", "nama_ortu", "alamat"]) {
      const v = String(fd.get(k) || "").trim();
      row[k] = v || null;
    }
    row.jumlah_pertemuan = Number(fd.get("jumlah_pertemuan"));
    const namaKelas = String(fd.get("kelas_nama") || "").trim().replace(/\s+/g, " ");
    withBusy(e.currentTarget, async () => {
      const kb = await kelasByNama(namaKelas);
      row.kelas_id = kb.k.id;
      if (fotoBlob) row.foto_url = await DB.uploadFoto(fotoBlob);
      else if (fotoRemoved) row.foto_url = null;
      if ((fotoBlob || fotoRemoved) && m.foto_url) await DB.removeFoto(m.foto_url);
      let saved;
      if (isNew) { saved = await DB.insert("murid", row); S.murid.push(saved); S.muridId = saved.id; pref.set("murid", saved.id); }
      else { saved = await DB.update("murid", m.id, row); Object.assign(muridById(m.id), saved); }
      pref.set("jml", row.jumlah_pertemuan);
      reindex(); md.close(); render();
      toast(isNew ? `${row.nama} ditambahkan ke ${kb.k.nama} · ${row.jumlah_pertemuan} pertemuan` : "Data murid diperbarui");
      if (kb.created) toast(`Kelas baru "${kb.k.nama}" dibuat`);
    });
  };
}

/* Cari kelas berdasarkan nama (tidak peka huruf besar/kecil); buat otomatis bila belum ada. */
async function kelasByNama(nama) {
  const found = S.kelas.find((k) => k.nama.trim().toLowerCase() === nama.toLowerCase());
  if (found) return { k: found, created: false };
  const k = await DB.insert("kelas", { nama, keterangan: null });
  S.kelas.push(k);
  return { k, created: true };
}

/* =============================================================
   PRESENSI — per murid
   ============================================================= */
function viewPresensi() {
  if (!S.murid.length)
    return `<section class="card glass"><div class="empty">${ic("users")}<b>Belum ada murid</b>Tambahkan murid terlebih dahulu — setiap murid punya pertemuannya sendiri.<br><button class="btn btn-primary" data-action="addMurid">${ic("plus")}Tambah Murid</button></div></section>`;
  if (!muridById(S.muridId)) S.muridId = (muridIn(S.presKelas)[0] || S.murid[0]).id;
  return `
  <div class="pres-layout">
    <section class="card glass pres-side">
      <div class="card-h" style="margin-bottom:12px"><div class="grow"><h3>Pilih Murid</h3><p>Klik nama murid untuk melihat pertemuannya.</p></div></div>
      <div style="display:grid;gap:8px">
        <label class="search"><span class="sr-only">Cari murid</span>${ic("search")}<input class="input" id="presQ" placeholder="Cari murid…" value="${esc(S.presQ)}"></label>
        ${S.kelas.length > 1 || S.murid.some((m) => !m.kelas_id) ? kelasSelect("presKelas", S.presKelas, true) : ""}
      </div>
      <div class="mlist" id="presList"></div>
    </section>
    <section class="card glass" id="presPanel">${presPanel()}</section>
  </div>`;
}
afterRender.presensi = () => {
  renderPresList();
  $("#presQ").addEventListener("input", (e) => { S.presQ = e.target.value; renderPresList(); });
};
function renderPresList() {
  const box = $("#presList");
  if (!box) return;
  const q = S.presQ.trim().toLowerCase();
  const list = muridIn(S.presKelas).filter((m) => matchQ(m, q));
  box.innerHTML = list.length ? list.map((m) => {
    const st = muridStat(m);
    return `<button class="mitem ${m.id === S.muridId ? "active" : ""}" data-action="pickMurid" data-id="${m.id}">
      ${avatar(m)}<span class="grow"><b>${esc(m.nama)}</b><small>${esc(kelasNama(m))}</small></span>
      <span class="prog" title="${st.n} dari ${st.total} pertemuan tercatat">${st.n}/${st.total}</span></button>`;
  }).join("") : `<p class="muted" style="text-align:center;font-size:13px">Tidak ada murid.</p>`;
}
actions.pickMurid = (el) => {
  S.muridId = el.dataset.id; pref.set("murid", S.muridId);
  $$("#presList .mitem").forEach((b) => b.classList.toggle("active", b.dataset.id === S.muridId));
  $("#presPanel").innerHTML = presPanel();
  if (window.innerWidth <= 1000) $("#presPanel").scrollIntoView({ behavior: "smooth", block: "start" });
};
function presPanel() {
  const m = muridById(S.muridId);
  if (!m) return `<div class="empty">${ic("users")}<b>Pilih murid</b></div>`;
  const st = muridStat(m);
  const tiles = [];
  let nextMarked = false;
  for (let n = 1; n <= st.total; n++) {
    const r = pmAt(m.id, n);
    let cls = !r ? "" : r.status ? "st-" + r.status : "scheduled";
    if (!r && !nextMarked) { cls = "next"; nextMarked = true; }
    tiles.push(`<button class="pnum ${cls}" data-action="pickPm" data-n="${n}" aria-label="Pertemuan ${n}${r ? ", " + fmtLong(r.tanggal) : ""}${r?.status ? ", " + STATUS[r.status].label : ""}">
      <span class="n">${n}</span><span class="d">${r ? fmtShort(r.tanggal) : "Atur"}</span>${r ? `<span class="st">${r.status ? STATUS[r.status].label : "Belum absen"}</span>` : ""}</button>`);
  }
  const hist = [...pmOf(m.id)].sort((a, b) => b.nomor - a.nomor);
  return `
  <div class="att-head">
    ${avatar(m)}
    <div class="grow"><h3>${esc(m.nama)}</h3><p>${ic("layers")}${esc(kelasNama(m))} · ${st.n} dari ${st.total} pertemuan tercatat</p></div>
    <button class="btn btn-ghost btn-sm" data-action="editMurid" data-id="${m.id}">${ic("edit")}Ubah murid</button>
  </div>
  <div class="att-sum">
    ${STATUS_KEYS.map((s) => `<span class="pill ${s}"><span class="dot"></span>${STATUS[s].label} ${st.c[s]}</span>`).join("")}
    <span class="grow"></span>${st.n ? pctBar(st.rate) : ""}
  </div>
  <p class="muted" style="font-size:13px;margin:0 0 12px">Klik nomor pertemuan → pilih tanggal di kalender → pilih status kehadiran → simpan.</p>
  <div class="pgrid">${tiles.join("")}</div>
  <div class="plegend mt"><span><i></i>Belum diatur</span><span><i class="s"></i>Tanggal diatur</span>${STATUS_KEYS.map((s) => `<span><i class="st-${s}"></i>${STATUS[s].label}</span>`).join("")}</div>
  <h4 style="font-size:15px;margin:22px 0 10px">Riwayat pertemuan</h4>
  ${hist.length ? `<div class="list hist">${hist.map((r) => histItem(r)).join("")}</div>` : `<p class="muted" style="font-size:13.5px">Belum ada pertemuan. Mulai dengan mengklik nomor 1.</p>`}`;
}
actions.pickPm = (el) => { const m = muridById(S.muridId); if (m) pmModal(m, Number(el.dataset.n)); };
function refreshPres() {
  if (currentRoute !== "presensi") return render();
  $("#presPanel").innerHTML = presPanel();
  renderPresList();
}

/* ---- Kalender (dipakai di popup pertemuan) ---- */
function mountCalendar(root, initISO, used) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let sel = initISO ? parseD(initISO) : new Date(today);
  let vy = sel.getFullYear(), vm = sel.getMonth();
  const yNow = today.getFullYear();
  root.innerHTML = `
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
      <div class="cal-sel">${ic("calendar")}<span>Tanggal: <b class="cal-text"></b></span></div>
      <div class="cal-warn" style="font-size:12.5px;margin-top:8px;color:#9a6a00"></div>
    </div>`;
  const selM = $(".select.m", root), selY = $(".select.y", root), grid = $(".cal-d", root);
  const years = [];
  const fillYears = () => {
    for (let y = Math.min(yNow - 3, vy); y <= Math.max(yNow + 3, vy); y++) if (!years.includes(y)) years.push(y);
    years.sort((a, b) => a - b);
    selY.innerHTML = years.map((y) => `<option value="${y}">${y}</option>`).join("");
  };
  function draw() {
    if (!years.includes(vy)) fillYears();
    selM.value = vm; selY.value = vy;
    const first = new Date(vy, vm, 1), off = (first.getDay() + 6) % 7, days = new Date(vy, vm + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < off; i++) { const d = new Date(vy, vm, i - off + 1); cells.push(`<button type="button" class="out" data-d="${toISO(d)}">${d.getDate()}</button>`); }
    for (let d = 1; d <= days; d++) {
      const dt = new Date(vy, vm, d), iso = toISO(dt);
      const cls = [dt.getDay() === 0 ? "sun" : "", +dt === +today ? "today" : "", +dt === +sel ? "sel" : "", used.has(iso) ? "used" : ""].join(" ");
      cells.push(`<button type="button" class="${cls}" data-d="${iso}" ${used.has(iso) ? `title="Sudah dipakai pertemuan ${used.get(iso)}"` : ""}>${d}</button>`);
    }
    while (cells.length % 7) { const d = new Date(vy, vm + 1, cells.length - off - days + 1); cells.push(`<button type="button" class="out" data-d="${toISO(d)}">${d.getDate()}</button>`); }
    grid.innerHTML = cells.join("");
    $(".cal-text", root).textContent = fmtLong(toISO(sel));
    const u = used.get(toISO(sel));
    $(".cal-warn", root).textContent = u ? `⚠ Tanggal ini sudah dipakai pertemuan ${u} murid ini.` : "";
  }
  fillYears(); draw();
  grid.onclick = (e) => { const b = e.target.closest("[data-d]"); if (!b) return; sel = parseD(b.dataset.d); vy = sel.getFullYear(); vm = sel.getMonth(); draw(); };
  $$("[data-nav]", root).forEach((b) => (b.onclick = () => { vm += Number(b.dataset.nav); if (vm < 0) { vm = 11; vy--; } if (vm > 11) { vm = 0; vy++; } draw(); }));
  selM.onchange = () => { vm = Number(selM.value); draw(); };
  selY.onchange = () => { vy = Number(selY.value); draw(); };
  $("[data-today]", root).onclick = () => { sel = new Date(today); vy = sel.getFullYear(); vm = sel.getMonth(); draw(); };
  return { get: () => toISO(sel) };
}

/* ---- Popup: atur tanggal + status satu pertemuan milik satu murid ---- */
function pmModal(m, n) {
  const r = pmAt(m.id, n);
  let status = r?.status || null;
  const used = new Map(pmOf(m.id).filter((x) => x.nomor !== n).map((x) => [x.tanggal, x.nomor]));
  const md = modal({
    title: `Pertemuan ${n} · ${esc(m.nama)}`, wide: true,
    body: `<div class="pm-grid">
      <div data-cal></div>
      <div>
      <div class="field"><span style="font-size:13px;font-weight:600;color:var(--ink-2)">Status kehadiran</span>
        <div class="seg seg-full" role="radiogroup" aria-label="Status kehadiran">${STATUS_KEYS.map((s) =>
          `<button type="button" class="${s} ${status === s ? "on" : ""}" data-st="${s}" role="radio" aria-checked="${status === s}">${STATUS[s].label}</button>`).join("")}</div>
        <small class="muted">Boleh dikosongkan dulu bila hanya ingin mengatur tanggal.</small></div>
      <label class="field mt"><span>Materi (opsional)</span><input class="input" data-materi maxlength="150" value="${esc(r?.materi || "")}" placeholder="cth. Matematika — Pecahan"></label>
      <label class="field mt"><span>Keterangan (opsional)</span><input class="input" data-ket maxlength="150" value="${esc(r?.keterangan || "")}" placeholder="cth. izin acara keluarga"></label>
      </div></div>`,
    foot: `${r ? `<button class="btn btn-danger btn-sm left" data-del>${ic("trash")}Reset</button>` : ""}
      <button class="btn btn-ghost" data-close>Batal</button>
      <button class="btn btn-primary" data-save>${ic("check")}Simpan</button>`,
  });
  const cal = mountCalendar($("[data-cal]", md), r?.tanggal, used);
  $$(".seg button", md).forEach((b) => (b.onclick = () => {
    status = status === b.dataset.st ? null : b.dataset.st; // klik lagi = batal pilih
    $$(".seg button", md).forEach((x) => { const on = x.dataset.st === status; x.classList.toggle("on", on); x.setAttribute("aria-checked", on); });
  }));
  $("[data-save]", md).onclick = (e) => withBusy(e.currentTarget, async () => {
    const row = {
      murid_id: m.id, nomor: n, tanggal: cal.get(), status,
      materi: $("[data-materi]", md).value.trim() || null,
      keterangan: $("[data-ket]", md).value.trim() || null,
      updated_at: new Date().toISOString(),
    };
    const [saved] = await DB.upsert("pertemuan_murid", [row], ["murid_id", "nomor"]);
    const i = S.pm.findIndex((x) => x.id === saved.id);
    if (i >= 0) S.pm[i] = saved; else S.pm.push(saved);
    reindex(); md.close(); refreshPres();
    toast(`${m.nama} · Pertemuan ${n}: ${status ? STATUS[status].label : "tanggal diatur"} (${fmtD(row.tanggal)})`);
  });
  $("[data-del]", md)?.addEventListener("click", async () => {
    if (!(await confirmBox(`Reset pertemuan ${n} milik <b>${esc(m.nama)}</b>? Tanggal dan status pertemuan ini akan dihapus.`, { ok: "Reset" }))) return;
    await withBusy(null, async () => {
      await DB.remove("pertemuan_murid", r.id);
      S.pm = S.pm.filter((x) => x.id !== r.id);
      reindex(); md.close(); refreshPres();
      toast(`Pertemuan ${n} direset`);
    });
  });
}

/* =============================================================
   REKAP
   ============================================================= */
function rekapData() {
  const list = muridIn(S.rekapKelas);
  const maxN = Math.max(0, ...list.map(jumlahOf));
  const rows = list.map((m) => ({ m, st: muridStat(m), total: jumlahOf(m), cells: Array.from({ length: maxN }, (_, i) => pmAt(m.id, i + 1)) }));
  return { list, maxN, rows };
}
function viewRekap() {
  if (!S.murid.length) return `<section class="card glass"><div class="empty">${ic("users")}<b>Belum ada murid</b></div></section>`;
  const { list, maxN, rows } = rekapData();
  const allRec = rows.flatMap((r) => r.cells.filter((x) => x?.status));
  const tc = countStatus(allRec);
  const kNama = S.rekapKelas === "__none" ? "Tanpa kelas" : kelasById(S.rekapKelas)?.nama || "Semua kelas";
  const cell = (r, n, total) => {
    if (n > total) return `<td class="st"><span class="cell na"></span></td>`;
    if (!r) return `<td class="st"><span class="cell none">·</span></td>`;
    const tip = `Pertemuan ${n} · ${fmtLong(r.tanggal)}${r.status ? " · " + STATUS[r.status].label : " · belum diabsen"}${r.materi ? " · " + r.materi : ""}${r.keterangan ? " — " + r.keterangan : ""}`;
    return `<td class="st"><span class="cell ${r.status || "sched"}" title="${esc(tip)}">${r.status ? STATUS[r.status].short : "•"}</span><small class="cd">${fmtD(r.tanggal, { day: "numeric", month: "numeric" })}</small></td>`;
  };
  return `
  <div class="stack">
    <section class="stats">
      <div class="stat glass"><div class="ico">${ic("users", "ic-lg")}</div><div><b>${list.length}</b><span>Murid · ${esc(kNama)}</span></div></div>
      <div class="stat glass"><div class="ico y">${ic("calendar", "ic-lg")}</div><div><b>${allRec.length}</b><span>Pertemuan tercatat</span></div></div>
      <div class="stat glass"><div class="ico">${ic("trend", "ic-lg")}</div><div><b>${pct(tc.hadir, allRec.length)}%</b><span>Kehadiran</span></div></div>
      <div class="stat glass"><div class="ico b">${ic("presensi", "ic-lg")}</div><div><b>${tc.izin + tc.sakit + tc.alpa}</b><span>Izin · Sakit · Alpa</span></div></div>
    </section>
    <section class="card glass">
      <div class="print-head"><h2>Rekap Presensi ${esc(kNama)} — Gubuk Lentera</h2><p>Lentera Agent Susukan I · KKN Kependidikan UNY 2026 · dicetak ${fmtD(toISO(new Date()))}</p></div>
      <div class="card-h no-print">
        <div class="grow"><h3>Rekap ${esc(kNama)}</h3><p>H = Hadir · I = Izin · S = Sakit · A = Alpa · • = tanggal diatur. Tanggal tertera di bawah setiap status.</p></div>
        ${kelasSelect("rekapKelas", S.rekapKelas)}
        <button class="btn btn-ghost" data-action="exportCsv">${ic("download")}Excel (CSV)</button>
        <button class="btn btn-ghost" data-action="print">${ic("printer")}Cetak</button>
      </div>
      ${list.length ? `<div class="table-wrap"><table class="tbl rekap">
        <thead><tr><th class="sticky">Nama murid</th>${Array.from({ length: maxN }, (_, i) => `<th class="pc">P${i + 1}</th>`).join("")}
          <th class="pc">H</th><th class="pc">I</th><th class="pc">S</th><th class="pc">A</th><th>Kehadiran</th></tr></thead>
        <tbody>${rows.map(({ m, st, total, cells }) => `<tr><td class="sticky"><div class="who">${avatar(m)}<div><b>${esc(m.nama)}</b><small>${esc(kelasNama(m))} · ${st.n}/${total}</small></div></div></td>
          ${cells.map((r, i) => cell(r, i + 1, total)).join("")}
          <td class="st"><b>${st.c.hadir}</b></td><td class="st">${st.c.izin}</td><td class="st">${st.c.sakit}</td><td class="st">${st.c.alpa}</td>
          <td>${st.n ? pctBar(st.rate) : `<span class="muted">–</span>`}</td></tr>`).join("")}</tbody>
      </table></div>` : `<div class="empty">${ic("users")}<b>Tidak ada murid di pilihan ini</b></div>`}
    </section>
  </div>`;
}
actions.print = () => window.print();
actions.exportCsv = () => {
  const { maxN, rows } = rekapData();
  const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const head = ["No", "Nama", "Kelas", ...Array.from({ length: maxN }, (_, i) => `P${i + 1}`), "Hadir", "Izin", "Sakit", "Alpa", "Tercatat", "Jumlah pertemuan", "% Hadir"];
  const lines = [head.map(q).join(";")];
  rows.forEach(({ m, st, total, cells }, i) => {
    lines.push([i + 1, m.nama, kelasNama(m),
      ...cells.map((r, j) => (j + 1 > total ? "" : r ? `${r.status ? STATUS[r.status].short : "-"} (${fmtD(r.tanggal, { day: "2-digit", month: "2-digit", year: "numeric" })})` : "")),
      st.c.hadir, st.c.izin, st.c.sakit, st.c.alpa, st.n, total, st.rate + "%"].map(q).join(";"));
  });
  const kNama = S.rekapKelas === "__none" ? "tanpa-kelas" : kelasById(S.rekapKelas)?.nama || "semua-kelas";
  download(`rekap-${kNama.replace(/\W+/g, "-").toLowerCase()}-${toISO(new Date())}.csv`, "﻿" + lines.join("\r\n"), "text/csv;charset=utf-8");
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
      <div class="card-h"><div class="grow"><h3>Kelas</h3><p>Kelas dibuat otomatis saat menambah murid. Di sini Anda bisa mengganti nama, menghapus, atau mengatur jumlah pertemuan semua murid di satu kelas sekaligus.</p></div>
        <button class="btn btn-primary" data-action="addKelas">${ic("plus")}Tambah Kelas</button></div>
      ${S.kelas.length ? `<div class="table-wrap"><table class="tbl">
        <thead><tr><th>Kelas &amp; asal sekolah</th><th class="num">Murid</th><th class="num">Jumlah pertemuan murid</th><th></th></tr></thead>
        <tbody>${S.kelas.map((k) => {
          const ms = muridIn(k.id), jml = [...new Set(ms.map(jumlahOf))].sort((a, b) => a - b);
          return `<tr><td><b>${esc(k.nama)}</b>${k.keterangan ? `<br><small class="muted">${esc(k.keterangan)}</small>` : ""}</td>
          <td class="num">${ms.length}</td><td class="num">${jml.length ? jml.join(", ") : "–"}</td>
          <td><div class="actions"><button class="icon-btn" data-action="editKelas" data-id="${k.id}" aria-label="Ubah">${ic("edit")}</button>
          <button class="icon-btn danger" data-action="delKelas" data-id="${k.id}" aria-label="Hapus">${ic("trash")}</button></div></td></tr>`;
        }).join("")}</tbody></table></div>`
        : `<div class="empty">${ic("layers")}<b>Belum ada kelas</b>Kelas otomatis dibuat saat menambah murid.</div>`}
    </section>
    <section class="card glass">
      <div class="card-h"><div class="grow"><h3>Database</h3><p>Sumber penyimpanan data aplikasi.</p></div></div>
      <div class="kv"><span>Mode</span><b>${DB.mode === "supabase" ? "Supabase (online)" : "Lokal — tersimpan di browser ini"}</b></div>
      <div class="kv"><span>Jumlah data</span><span>${S.kelas.length} kelas · ${S.murid.length} murid · ${S.pm.length} pertemuan</span></div>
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
  const n = muridIn(k.id).length;
  if (!(await confirmBox(`Hapus kelas <b>${esc(k.nama)}</b>?${n ? ` ${n} murid di kelas ini tetap ada (beserta presensinya) namun menjadi "tanpa kelas".` : ""}`, { ok: "Hapus kelas" }))) return;
  await withBusy(null, async () => { await DB.remove("kelas", k.id); await loadAll(); render(); toast("Kelas dihapus"); });
};
function kelasForm(k) {
  const isNew = !k;
  const ms = k ? muridIn(k.id) : [];
  const minAll = Math.max(1, ...ms.map((m) => maxNomor(m.id)));
  const md = modal({
    title: isNew ? "Tambah Kelas" : "Ubah Kelas",
    body: `<form id="kForm" style="display:grid;gap:14px">
      <label class="field"><span>Kelas &amp; asal sekolah *</span><input class="input" name="nama" required maxlength="80" value="${esc(k?.nama || "")}" placeholder="cth. 1 SDN Barongan"><small>Tulis kelas lalu nama sekolah, cth. 1 SDN Barongan atau A1 TK Insan Quantum.</small></label>
      <label class="field"><span>Keterangan</span><input class="input" name="keterangan" maxlength="120" value="${esc(k?.keterangan || "")}" placeholder="cth. Senin & Kamis, 15.30"></label>
      ${ms.length ? `<label class="field"><span>Samakan jumlah pertemuan semua murid (opsional)</span><input class="input" type="number" name="jml" min="${minAll}" max="100" placeholder="Kosongkan bila tidak diubah">
        <small>Mengubah jumlah pertemuan ${ms.length} murid di kelas ini sekaligus${minAll > 1 ? ` (minimal ${minAll})` : ""}.</small></label>` : ""}
    </form>`,
    foot: `<button class="btn btn-ghost" data-close>Batal</button><button class="btn btn-primary" data-save>${ic("check")}Simpan</button>`,
  });
  const f = $("#kForm", md);
  f.onsubmit = (e) => { e.preventDefault(); $("[data-save]", md).click(); };
  $("[data-save]", md).onclick = (e) => {
    if (!f.reportValidity()) return;
    const row = { nama: f.nama.value.trim().replace(/\s+/g, " "), keterangan: f.keterangan.value.trim() || null };
    const dup = S.kelas.find((x) => x.id !== k?.id && x.nama.toLowerCase() === row.nama.toLowerCase());
    if (dup) { toast(`Kelas "${dup.nama}" sudah ada`, "err"); return; }
    const jml = f.jml?.value ? Number(f.jml.value) : null;
    withBusy(e.currentTarget, async () => {
      if (isNew) S.kelas.push(await DB.insert("kelas", row));
      else Object.assign(k, await DB.update("kelas", k.id, row));
      if (jml) for (const m of ms) if (m.jumlah_pertemuan !== jml) Object.assign(m, await DB.update("murid", m.id, { jumlah_pertemuan: jml }));
      reindex(); md.close(); render(); toast(isNew ? "Kelas ditambahkan" : "Kelas diperbarui");
    });
  };
}
actions.backup = () => {
  const data = DB.mode === "local" ? DB.exportLocal() : { kelas: S.kelas, murid: S.murid, pertemuan_murid: S.pm };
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
  if (!(await confirmBox("Hapus SEMUA data lokal (murid, kelas, presensi)? Tindakan ini tidak bisa dibatalkan.", { ok: "Hapus semua" }))) return;
  DB.resetLocal(); location.hash = ""; location.reload();
};

/* =============================================================
   MULAI — splash screen → langsung ke aplikasi
   ============================================================= */
startApp();
