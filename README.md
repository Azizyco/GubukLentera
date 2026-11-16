# Presensi Gubuk Lentera

Website presensi bimbingan belajar **Gubuk Lentera** — Lentera Agent Susukan I, KKN Kependidikan UNY 2026.
Dibuat dengan HTML, CSS, dan JavaScript murni + Supabase (database & penyimpanan foto).
Website dibuka **tanpa login**: splash screen animasi logo tampil saat memuat, lalu langsung masuk ke dashboard.

## Fitur
| Menu | Fungsi |
|---|---|
| Dashboard | Statistik murid, kelas, pertemuan terlaksana, rata-rata kehadiran, grafik per pertemuan, murid yang perlu perhatian |
| Data Murid | Tambah / ubah / hapus / cari murid (nama, kelas & asal sekolah — diketik langsung (cth. `1 SDN Barongan`), JK, tgl lahir, sekolah, HP/WA, orang tua, alamat, **foto dari kamera/galeri**) |
| Presensi | **Per murid, tanpa batas pertemuan** (bimbel terbuka): pilih murid → klik **+ Pertemuan baru** setiap ia datang → popup kalender + status Hadir/Izin/Sakit/Alpa → simpan |
| Rekap Presensi | Tabel murid × pertemuan, total H/I/S/A, tanggal terakhir hadir, ekspor CSV (Excel), cetak |
| Pengaturan | Kelola kelas (ganti nama, hapus), cadangan data |

Murid yang ditambahkan langsung muncul di halaman Presensi; nomor pertemuannya bertambah sendiri setiap kali ia datang. Kelas dibuat otomatis dari nama kelas yang diketik.

## Mencoba langsung (mode lokal)
Tanpa konfigurasi apa pun, aplikasi berjalan dalam **mode lokal**: data disimpan di browser.

1. Jalankan server statis di folder ini, misalnya `python -m http.server 8000`, lalu buka http://localhost:8000
   (atau pakai ekstensi *Live Server* di VS Code).
2. Splash screen tampil, lalu dashboard terbuka otomatis.

> Mode lokal hanya untuk uji coba — data tidak tersinkron antar perangkat.

## Menghubungkan ke Supabase
1. Buat proyek di https://supabase.com.
2. Buka **SQL Editor**, tempel seluruh isi [`supabase/schema.sql`](supabase/schema.sql), lalu **Run**.
   *Database lama (versi pertemuan per kelas)?* Jalankan [`supabase/migrasi-pertemuan-per-murid.sql`](supabase/migrasi-pertemuan-per-murid.sql) sekali — data lama ikut dipindahkan.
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
