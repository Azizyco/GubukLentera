# Presensi Gubuk Lentera

Website presensi bimbingan belajar **Gubuk Lentera** — Lentera Agent Susukan I, KKN Kependidikan UNY 2026.
Dibuat dengan HTML, CSS, dan JavaScript murni + Supabase (database & penyimpanan foto).
Website dibuka **tanpa login**: splash screen animasi logo tampil saat memuat, lalu langsung masuk ke dashboard.

## Fitur
| Menu | Fungsi |
|---|---|
| Dashboard | Statistik murid, kelas, pertemuan terlaksana, rata-rata kehadiran, grafik per pertemuan, murid yang perlu perhatian |
| Data Murid | Tambah / ubah / hapus / cari murid (nama, kelas, JK, tgl lahir, sekolah, HP/WA, orang tua, alamat, **foto**) |
| Presensi | Klik nomor pertemuan → popup kalender (tanggal, bulan, tahun) → isi Hadir/Izin/Sakit/Alpa → simpan. Bisa diedit kapan saja |
| Rekap Presensi | Tabel murid × pertemuan, total H/I/S/A, persentase, ekspor CSV (Excel), cetak |
| Pengaturan | Kelola kelas & jumlah pertemuan, cadangan data |

Murid yang ditambahkan otomatis muncul di semua pertemuan kelasnya — tidak perlu input dua kali.

## Mencoba langsung (mode lokal)
Tanpa konfigurasi apa pun, aplikasi berjalan dalam **mode lokal**: data disimpan di browser.

1. Jalankan server statis di folder ini, misalnya `python -m http.server 8000`, lalu buka http://localhost:8000
   (atau pakai ekstensi *Live Server* di VS Code).
2. Splash screen tampil, lalu dashboard terbuka otomatis.

> Mode lokal hanya untuk uji coba — data tidak tersinkron antar perangkat.

## Menghubungkan ke Supabase
1. Buat proyek di https://supabase.com.
2. Buka **SQL Editor**, tempel seluruh isi [`supabase/schema.sql`](supabase/schema.sql), lalu **Run**.
3. Buka **Project Settings → API**, salin *Project URL* dan *anon public key* ke [`js/config.js`](js/config.js).
4. Muat ulang website.

> **Perhatian keamanan:** karena tanpa login, siapa pun yang mengetahui alamat website dapat melihat
> dan mengubah data murid & presensi. Bagikan link hanya kepada tim pengajar.

## Publikasi
Karena berupa file statis, folder ini bisa langsung di-deploy ke GitHub Pages, Netlify, atau Vercel.

## Struktur
```
index.html            halaman utama
css/style.css         tampilan (putih + hijau kekuningan, glassmorphism, responsif)
js/config.js          konfigurasi Supabase
js/db.js              lapisan data (Supabase / lokal)
js/app.js             logika aplikasi
supabase/schema.sql   tabel, relasi, RLS, bucket foto
assets/               logo & ilustrasi gunung
```
