-- =============================================================
--  Gubuk Lentera — Skema database Supabase (TANPA LOGIN)
--  Jalankan seluruh file ini di Supabase → SQL Editor → New query
--
--  Website dibuka tanpa login, jadi siapa pun yang tahu alamat
--  website dapat melihat & mengubah data. Bagikan link hanya
--  kepada tim pengajar.
-- =============================================================

create extension if not exists "pgcrypto";

-- ---------- Tabel ----------
-- Kelas hanya sebagai label pengelompokan murid (jumlah_pertemuan di sini tidak dipakai lagi).
create table if not exists public.kelas (
  id                uuid primary key default gen_random_uuid(),
  nama              text not null,
  jumlah_pertemuan  int  not null default 12 check (jumlah_pertemuan between 1 and 100),
  keterangan        text,
  created_at        timestamptz not null default now()
);

create table if not exists public.murid (
  id             uuid primary key default gen_random_uuid(),
  nama           text not null,
  kelas_id       uuid references public.kelas(id) on delete set null,
  jenis_kelamin  text check (jenis_kelamin in ('L','P')),
  tanggal_lahir  date,
  sekolah        text,
  no_hp          text,
  nama_ortu      text,
  alamat         text,
  foto_url          text,
  jumlah_pertemuan  int not null default 12 check (jumlah_pertemuan between 1 and 100),
  created_at        timestamptz not null default now()
);

-- Setiap murid punya urutan pertemuan sendiri (1, 2, 3, ...) dengan tanggalnya sendiri.
-- status NULL = tanggal sudah diatur tetapi belum diabsen.
create table if not exists public.pertemuan_murid (
  id          uuid primary key default gen_random_uuid(),
  murid_id    uuid not null references public.murid(id) on delete cascade,
  nomor       int  not null check (nomor > 0),
  tanggal     date not null,
  status      text check (status in ('hadir','izin','sakit','alpa')),
  materi      text,
  keterangan  text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (murid_id, nomor)
);

create index if not exists murid_kelas_idx     on public.murid(kelas_id);
create index if not exists pm_tanggal_idx      on public.pertemuan_murid(tanggal);

-- ---------- Row Level Security: akses publik (anon) ----------
alter table public.kelas           enable row level security;
alter table public.murid           enable row level security;
alter table public.pertemuan_murid enable row level security;

drop policy if exists "public full kelas" on public.kelas;
drop policy if exists "public full murid" on public.murid;
drop policy if exists "public full pm"    on public.pertemuan_murid;
create policy "public full kelas" on public.kelas           for all to anon, authenticated using (true) with check (true);
create policy "public full murid" on public.murid           for all to anon, authenticated using (true) with check (true);
create policy "public full pm"    on public.pertemuan_murid for all to anon, authenticated using (true) with check (true);

-- ---------- Storage untuk foto murid ----------
insert into storage.buckets (id, name, public)
values ('foto-murid', 'foto-murid', true)
on conflict (id) do nothing;

drop policy if exists "admin upload foto"  on storage.objects;
drop policy if exists "admin update foto"  on storage.objects;
drop policy if exists "admin delete foto"  on storage.objects;
drop policy if exists "public upload foto" on storage.objects;
drop policy if exists "public update foto" on storage.objects;
drop policy if exists "public delete foto" on storage.objects;
drop policy if exists "public read foto"   on storage.objects;
-- select diperlukan Supabase agar foto lama bisa dihapus saat diganti
create policy "public read foto" on storage.objects for select to anon, authenticated
  using (bucket_id = 'foto-murid');
create policy "public upload foto" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'foto-murid');
create policy "public update foto" on storage.objects for update to anon, authenticated
  using (bucket_id = 'foto-murid');
create policy "public delete foto" on storage.objects for delete to anon, authenticated
  using (bucket_id = 'foto-murid');

-- Kelas tidak perlu dibuat di sini: kelas otomatis dibuat saat
-- menambahkan murid dengan nama kelas baru.
