-- =============================================================
--  MIGRASI: pertemuan per kelas  →  pertemuan per murid
--  Jalankan SEKALI di Supabase → SQL Editor bila database Anda
--  dibuat dengan versi schema.sql sebelumnya.
--  Data presensi lama otomatis dipindahkan; tabel lama tidak dihapus.
-- =============================================================

-- 1) jumlah pertemuan sekarang disimpan per murid
alter table public.murid
  add column if not exists jumlah_pertemuan int not null default 12
  check (jumlah_pertemuan between 1 and 100);

update public.murid m set jumlah_pertemuan = k.jumlah_pertemuan
from public.kelas k
where m.kelas_id = k.id and m.jumlah_pertemuan = 12 and k.jumlah_pertemuan <> 12;

-- 2) tabel baru: satu baris = satu pertemuan milik satu murid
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
create index if not exists pm_tanggal_idx on public.pertemuan_murid(tanggal);

alter table public.pertemuan_murid enable row level security;
drop policy if exists "public full pm" on public.pertemuan_murid;
create policy "public full pm" on public.pertemuan_murid
  for all to anon, authenticated using (true) with check (true);

-- 3) pindahkan data lama (bila tabel lama ada)
do $$
begin
  if to_regclass('public.pertemuan') is not null and to_regclass('public.presensi') is not null then
    insert into public.pertemuan_murid (murid_id, nomor, tanggal, materi, status, keterangan)
    select m.id, p.nomor, p.tanggal, p.materi, pr.status, pr.keterangan
    from public.pertemuan p
    join public.murid m on m.kelas_id = p.kelas_id
    left join public.presensi pr on pr.pertemuan_id = p.id and pr.murid_id = m.id
    on conflict (murid_id, nomor) do nothing;
  end if;
end $$;

-- 4) (opsional) setelah memastikan data aman, tabel lama boleh dihapus:
-- drop table if exists public.presensi;
-- drop table if exists public.pertemuan;
