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
  foto_url       text,
  created_at     timestamptz not null default now()
);

create table if not exists public.pertemuan (
  id          uuid primary key default gen_random_uuid(),
  kelas_id    uuid not null references public.kelas(id) on delete cascade,
  nomor       int  not null check (nomor > 0),
  tanggal     date not null,
  materi      text,
  created_at  timestamptz not null default now(),
  unique (kelas_id, nomor)
);

create table if not exists public.presensi (
  id            uuid primary key default gen_random_uuid(),
  pertemuan_id  uuid not null references public.pertemuan(id) on delete cascade,
  murid_id      uuid not null references public.murid(id) on delete cascade,
  status        text not null check (status in ('hadir','izin','sakit','alpa')),
  keterangan    text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  unique (pertemuan_id, murid_id)
);

create index if not exists murid_kelas_idx      on public.murid(kelas_id);
create index if not exists pertemuan_kelas_idx  on public.pertemuan(kelas_id);
create index if not exists presensi_murid_idx   on public.presensi(murid_id);

-- ---------- Row Level Security: akses publik (anon) ----------
alter table public.kelas     enable row level security;
alter table public.murid     enable row level security;
alter table public.pertemuan enable row level security;
alter table public.presensi  enable row level security;

drop policy if exists "admin full kelas"     on public.kelas;
drop policy if exists "admin full murid"     on public.murid;
drop policy if exists "admin full pertemuan" on public.pertemuan;
drop policy if exists "admin full presensi"  on public.presensi;
drop policy if exists "public full kelas"     on public.kelas;
drop policy if exists "public full murid"     on public.murid;
drop policy if exists "public full pertemuan" on public.pertemuan;
drop policy if exists "public full presensi"  on public.presensi;
create policy "public full kelas"     on public.kelas     for all to anon, authenticated using (true) with check (true);
create policy "public full murid"     on public.murid     for all to anon, authenticated using (true) with check (true);
create policy "public full pertemuan" on public.pertemuan for all to anon, authenticated using (true) with check (true);
create policy "public full presensi"  on public.presensi  for all to anon, authenticated using (true) with check (true);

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
create policy "public upload foto" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'foto-murid');
create policy "public update foto" on storage.objects for update to anon, authenticated
  using (bucket_id = 'foto-murid');
create policy "public delete foto" on storage.objects for delete to anon, authenticated
  using (bucket_id = 'foto-murid');

-- ---------- Data awal ----------
insert into public.kelas (nama, jumlah_pertemuan)
select 'Kelas A', 12
where not exists (select 1 from public.kelas);
