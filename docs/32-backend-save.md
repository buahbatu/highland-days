# 32 · Akun Publik, Backend & Save

Game publik dengan akun wajib, 18+, daftar memakai kode (ADR-043). Supabase menyimpan akun & data, server dunia yang menulis progres (ADR-044).

## 1. Setup Supabase
1. Project dibuat otomatis lewat `npm run setup` (P5-01), region **Singapore**.
2. `Project URL` & kunci publik masuk `.env.local`; service role hanya di Vercel env & secrets server dunia.
3. Semua perubahan skema ditulis sebagai file SQL di `supabase/migrations/NNN_nama.sql` (tidak ada klik manual tanpa catatan). Migrasi `001_fondasi` mencabut hak bawaan `anon`/`authenticated` atas tabel, sequence & function baru di skema `public`: setiap tabel wajib memberi `grant` + RLS secara eksplisit di migrasinya.
4. Auth **Email + Password** dengan **konfirmasi email**. Sign up langsung dari klien **dimatikan**: pendaftaran hanya lewat function `api/register` yang memeriksa kode (§2).
5. Paket **Free** selama uji; **Pro** saat rilis publik (backup harian, tidak di-pause, kuota lebih besar).

## 2. Daftar, Masuk & Kode
### Daftar (P5-02, P5-03)
1. Pemain mengisi **kode undangan/redeem**, email, password, tanggal lahir, dan mencentang persetujuan (syarat layanan, kebijakan privasi, panduan komunitas).
2. `api/register` (Vercel function, service role):
   - rate limit per IP (5 percobaan/jam) & per kode;
   - umur dari tanggal lahir **≥ 18 tahun**, kalau kurang ditolak dengan pesan ramah (tanggal lahir tidak disimpan, hanya tahun lahir & waktu konfirmasi);
   - fungsi SQL `redeem_code(code)` mengunci baris kode, cek kedaluwarsa & sisa pakai, lalu menambah pemakaian secara atomik;
   - membuat user Supabase (email konfirmasi dikirim) + baris `profiles`.
3. Setelah email dikonfirmasi & login pertama: **buat karakter** (nama, bentuk dasar, asal kawasan; `15`), lalu pilih server.

### Masuk & lupa password
- Layar masuk: **Masuk**, **Daftar (pakai kode)**, **Lupa password**.
- Lupa password memakai alur Supabase biasa dengan pesan **generik** ("Kalau email terdaftar, link reset sudah dikirim"), supaya email orang lain tidak bisa ditebak. Rate limit bawaan Supabase + per IP.
- Satu akun = satu karakter utama (karakter tambahan bisa dipertimbangkan nanti, Backlog).

### Kode
| Jenis | Dibuat oleh | Isi |
|---|---|---|
| **Undangan admin** | Backoffice (P6B-05) | batas pakai (1–1000), kedaluwarsa, catatan |
| **Undangan pemain** | Pemain lama (P6B-08) | 1 pakai per kode, kuota per pemain (mis. 3/bulan) |
| **Redeem** | Backoffice | sama dengan undangan admin, bisa memberi hadiah awal (item/diamond) |

Kode 8 karakter tanpa huruf mirip (tanpa `0/O`, `1/I/L`). Pemakaian dicatat di `code_redemptions` (siapa, kapan) untuk menelusuri spam.

## 3. Skema Tabel (garis besar)
```sql
-- akun & profil
profiles(user_id pk → auth.users, display_name unique, birth_year int, adult_confirmed_at timestamptz,
         origin_area text, look jsonb, bio text, created_at, deleted_at)
admins(user_id pk → auth.users, role text check (role in ('owner','moderator')))

-- kode
invite_codes(code pk, kind text check (kind in ('admin','player','redeem')), created_by uuid,
             max_uses int, used int default 0, expires_at timestamptz, reward jsonb, note text, created_at)
code_redemptions(code → invite_codes, user_id → auth.users, redeemed_at, primary key (code, user_id))

-- server dunia & save (ditulis server dunia dengan service role)
world_servers(id text pk, name, region, url, capacity int, online int, status text, heartbeat_at)
world_states(server_id pk → world_servers, schema_version int, version bigint, data jsonb, updated_at)
player_saves(user_id pk → auth.users, server_id → world_servers, schema_version int, version bigint,
             data jsonb, updated_at)
plots(server_id, plot_id, area text, kind text check (kind in ('home','field')), owner uuid,
      data jsonb, version bigint, primary key (server_id, plot_id))
save_snapshots(id, kind text check (kind in ('world','player','plot')), ref text, data jsonb, created_at)

-- sosial
friendships(a uuid, b uuid, status text check (status in ('pending','accepted')), requested_by uuid,
            created_at, primary key (a, b), check (a < b))
relationships(a uuid, b uuid, stage text, since timestamptz, primary key (a, b), check (a < b)) -- 16
blocks(blocker uuid, blocked uuid, created_at, primary key (blocker, blocked))
chat_messages(id, kind text check (kind in ('direct','nearby')), from_user, to_user, server_id,
              text varchar(500), created_at)
mailbox(id, from_user, to_user, kind text check (kind in ('letter','voice','gift','system')),
        body, storage_path, payload jsonb, read_at, created_at)

-- keamanan & backoffice
reports(id, reporter, reported, kind text, context jsonb, status text, handled_by, created_at, handled_at)
sanctions(id, user_id, kind text check (kind in ('warning','mute','suspend','ban')), until timestamptz,
          reason text, by_admin, created_at)
wallet_ledger(id, user_id, currency text check (currency in ('coin','diamond')), delta bigint,
              reason text, source text, by_admin uuid, created_at)            -- semua perubahan diamond & koreksi admin
admin_audit(id, admin_id, action text, target uuid, detail jsonb, reason text not null, created_at)

-- performa (P1B-22e, ADR-058; anonim, tanpa user_id/IP)
perf_reports(id, created_at, build, area, tier, relief, fps_cap, gpu, touch, screen, seconds, frames,
             fps, p95, worst, janks, jank_area, jank_shader, jank_other)   -- dihapus otomatis > 90 hari (pg_cron)
perf_summary  -- view harian per tingkat/GPU untuk backoffice (P6B), tidak bisa dibaca klien
```
- Uang biasa (koin) tinggal di `player_saves.data`; **diamond** & semua penyesuaian admin dicatat di `wallet_ledger` supaya bisa diaudit dan dikembalikan.
- `chat_messages` kind `nearby` hanya disimpan untuk keperluan laporan (§6).

## 4. Hak Akses (Row Level Security)
Prinsip: **klien membaca miliknya sendiri, server & function menulis**.

| Tabel | Klien (role `authenticated`) | Server dunia / function (service role) |
|---|---|---|
| `profiles` | baca semua kolom publik (nama, look, bio, asal kawasan); ubah `bio`/`look` milik sendiri lewat RPC | semua |
| `player_saves`, `world_states`, `plots`, `save_snapshots` | **baca** save sendiri saja; tidak bisa menulis | semua |
| `friendships`, `blocks` | baca baris yang melibatkan diri sendiri; ubah lewat RPC (`request_friend`, `accept_friend`, `block_user`) | semua |
| `relationships` | baca miliknya | ditulis server dunia (alur `16`) |
| `chat_messages`, `mailbox` | baca yang dikirim/diterima sendiri, tidak termasuk dari pemain yang diblokir | ditulis server dunia / function |
| `reports` | buat laporan (insert), baca laporan sendiri | semua (backoffice) |
| `perf_reports` | **insert saja** (juga `anon`, tanpa akun), tidak bisa membaca | semua (backoffice lewat `perf_summary`) |
| `invite_codes`, `code_redemptions`, `sanctions`, `wallet_ledger`, `admin_audit`, `admins`, `world_servers` | tidak bisa (kecuali baca `world_servers` & kode undangan miliknya) | semua |

```sql
-- contoh pola
alter table public.player_saves enable row level security;
create policy "baca save sendiri" on public.player_saves
  for select to authenticated using (user_id = auth.uid());
-- tidak ada policy insert/update/delete untuk authenticated → hanya service role yang bisa menulis
```
Backoffice (P6B-05) adalah aplikasi terpisah yang memanggil function admin; function mengecek tabel `admins` dan menulis `admin_audit` untuk setiap aksi.

## 5. Storage
- Bucket **privat** `media`: `{userId}/voice/…` (voice note, `31` §2), `{userId}/photos/…` (foto dalam game, WebP).
- Klien tidak mengunggah langsung ke folder orang lain: upload & pembuatan signed URL lewat function yang mengecek pertemanan & blokir.
- Signed URL berlaku 1 jam.

## 6. Privasi & Data (UU PDP)
- **Data minimal**: email, password (dikelola Supabase), tahun lahir + waktu konfirmasi 18+, nama tampilan & karakter. Tanpa nama asli, alamat, nomor HP, atau foto wajah.
- **Persetujuan** syarat layanan & kebijakan privasi saat daftar (versi yang disetujui dicatat).
- **Hapus akun** (P6B-06) dari pengaturan: profil & save dihapus, kavling dikembalikan, chat & voice note dianonimkan/dihapus; selesai ≤ 30 hari (ada masa batal 7 hari). **Unduh data saya** dalam JSON.
- **Laporan performa anonim** (P1B-22e, ADR-058): FPS, p95, sentakan, tingkat grafis, nama GPU, ukuran layar, area & versi build; tanpa akun, ID perangkat, posisi, atau alamat IP (tidak disimpan di tabel). Bisa dimatikan di Pengaturan → Grafis → Laporan performa; dimatikan = data sesi langsung dibuang.
- **Masa simpan**: laporan performa 90 hari, chat dekat 30 hari, pesan pribadi sampai dihapus pemilik/akun, voice note 90 hari, laporan & sanksi 1 tahun setelah selesai, `admin_audit` & `wallet_ledger` 5 tahun (keperluan transaksi).
- Data pemain yang diblokir tidak pernah dikirim ke pemblokir (chat, posisi, voice, profil detail).

## 7. Save Game
### Skema & Versi
- Save divalidasi **zod** (`src/save/schema.ts`), punya `schemaVersion`. Setiap perubahan struktur → naikkan versi + migrasi `src/save/migrations/vN_to_vN+1.ts` + test. Server dunia & klien memakai schema & migrasi yang sama.

### Strategi Penyimpanan
| Lapisan | Kapan | Isi |
|---|---|---|
| **Server dunia → Postgres** | data berubah: tiap 30 detik, saat pemain keluar, saat Day Tick, saat server dimatikan | `player_saves`, `plots`, `world_states` |
| **Snapshot** | tiap Day Tick nyata pertama per hari kalender (simpan 14 terakhir per pemain & server) | backup |
| **IndexedDB lokal** | sebelum server dunia ada (P2–P4): save lokal penuh; setelah online: hanya cache aset, pengaturan & antrean Command | — |
| **Export manual** | P2-09, mode lokal saja | File `.json` |

### Optimistic Concurrency
```sql
create or replace function public.save_player(p_user uuid, p_expected bigint, p_schema int, p_data jsonb)
returns bigint language plpgsql security definer set search_path = public as $$
declare v bigint;
begin
  update public.player_saves
     set data = p_data, schema_version = p_schema, version = version + 1, updated_at = now()
   where user_id = p_user and version = p_expected
  returning version into v;
  if v is null then raise exception 'VERSION_CONFLICT'; end if;
  return v;
end $$;
revoke all on function public.save_player from public, authenticated;
```
- `VERSION_CONFLICT` berarti ada server lain yang menulis lebih dulu (mis. pemain pindah server saat server lama belum selesai menyimpan): server memuat ulang versi terbaru lalu menerapkan ulang perubahannya; kalau tidak bisa, versi terbaru menang dan kejadian dicatat.
- Pemain hanya boleh aktif di satu server; saat pindah, server lama menyimpan dulu sebelum server baru memuat.

### Pindahan dari save lokal
Saat pemain pertama kali masuk server dunia (P5-08), save lokal mode P2–P4 **tidak** diimpor (progres uji, bukan progres publik); pemain mulai baru di dunia bersama.

## 8. Operasional
- Paket Supabase **Free** di-*pause* bila tidak aktif ±7 hari: selama uji, keep-alive harian lewat Vercel Cron `api/keepalive` (memakai `CRON_SECRET`). Setelah Pro + server dunia yang selalu menulis, keep-alive tidak diperlukan lagi.
- Pemantauan biaya & kuota (P5-11): ukuran DB, storage (voice note & foto), egress Supabase; CPU/egress Fly; menit voice LiveKit. Dirangkum di backoffice dan diperiksa bulanan.
