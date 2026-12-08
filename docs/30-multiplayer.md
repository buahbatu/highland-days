# 30 · Dunia Bersama (Online)

Satu Bandung yang ditinggali banyak pemain sekaligus, seperti GTA Online (ADR-043). Teknologi & angka dasarnya ada di ADR-044.

## 1. Model
- **Server dunia otoritatif**: satu proses Node.js + Colyseus (Room `world`) per salinan Bandung ("Bandung 1", "Bandung 2", …), berjalan di Fly.io Singapura.
- Server adalah **satu-satunya sumber kebenaran**: jam & cuaca, NPC, isi dunia, uang, item, dan hasil semua aksi. Klien hanya mengirim niat (gerak & Command) dan menampilkan hasil.
- Kapasitas: target **150 pemain**, batas keras **200** per server. Server penuh → pilih server lain.
- Semua pemain **saling terlihat di mana saja** (jalan, sawah, pantai, toko), dibatasi interest management (§5) supaya hemat bandwidth.
- Sebelum server dunia ada (P2–P4), game berjalan lokal: Command dijalankan dispatcher di klien dengan aturan yang sama.

## 2. Topologi
```
 Browser / HP (klien)
   ├─ HTTPS ─────────► Vercel (game statis + API kecil: daftar, kode undangan)
   ├─ Supabase Auth ─► login → JWT
   ├─ WSS (Colyseus) ► Server dunia (Fly.io sin) ──► Supabase Postgres (save, sosial, log)
   └─ WebRTC ────────► LiveKit (voice, token dari server dunia)
```

## 3. Masuk ke Dunia
1. Login Supabase (`32` §2) → klien punya JWT.
2. Layar pilih server: daftar dari tabel `world_servers` (nama, isi/kapasitas, teman yang sedang di sana). Default = server terakhir.
3. Klien membuka koneksi Colyseus ke server itu dengan JWT. Server memverifikasi JWT, cek akun tidak di-banned & server belum penuh.
4. Server memuat save pemain (`player_saves`), menaruh karakter di posisi terakhir (atau di rumahnya kalau pertama kali / posisi tidak valid), lalu mengirim `state:full` untuk cincin chunk di sekitarnya.
5. Satu akun hanya boleh punya **satu sesi** aktif; login dari tempat lain menutup sesi lama dengan pesan ramah.

## 4. Jenis Pesan
Semua pesan divalidasi zod di kedua sisi. Posisi memakai pesan biner ringkas; sisanya JSON kecil (< 2 KB, kecuali `state:full`).

| Pesan | Arah | Frekuensi | Isi |
|---|---|---|---|
| `move` | klien → server | ≤ 10 Hz saat bergerak | `{seq, x, z, dir, anim, vehicle?}` (niat + posisi prediksi) |
| `pos` | server → klien | 10 Hz | posisi pemain lain di cincin 3×3 chunk (maks. 40 terdekat), biner, sentimeter relatif chunk |
| `cmd` | klien → server | saat aksi | `{cmdId, command}` |
| `cmd:ack` | server → pengirim | balasan | `{cmdId, ok, reason?}` |
| `patch` | server → klien | saat berubah | perubahan objek dunia di chunk yang dilihat klien (tanah, tanaman, pintu, objek) |
| `chunk:enter` / `chunk:leave` | server → klien | saat pindah chunk | isi chunk baru (pemain, NPC, objek dinamis) / buang |
| `world:tick` | server → klien | tiap 1 menit game (2,5 dtk) | `{minute, day, season, year, weather}` untuk koreksi jam |
| `npc` | server → klien | 4 Hz | posisi NPC di cincin chunk |
| `social:request` / `social:response` | pemain ↔ pemain lewat server | saat ajak | ajak follow, bonceng, dansa, kencan, minta izin masuk rumah |
| `emote`, `outfit` | server → klien sekitar | saat aksi | `{id, emote}` / `{id, outfit}` |
| `chat` | lewat server | saat kirim | chat dekat (radius ±30 m) & pesan pribadi (`32` §3) |
| `kick` | server → klien | jarang | alasan (sesi ganda, banned, curang, server dimatikan) |

## 5. Interest Management (P6-02)
- Dunia dibagi **chunk 64 × 64 m**, grid yang sama dengan streaming dunia (ADR-032).
- Tiap klien "berlangganan" **cincin 3×3 chunk** di sekitar karakternya. Pindah chunk → server mengirim `chunk:enter` untuk chunk baru dan `chunk:leave` untuk yang ditinggal.
- Server menyimpan indeks `chunk → pemain` dan hanya mengirim `pos`, `npc`, `patch`, `emote` ke pemain yang berlangganan chunk tersebut.
- Kalau dalam cincin ada lebih dari 40 pemain, yang dikirim tiap tick adalah 40 terdekat; sisanya bergiliran 2 Hz (tetap tampil, gerak lebih kasar).
- Interior (rumah, toko) adalah ruang terpisah: hanya pemain di ruang yang sama yang saling menerima.
- Pemain di luar cincin hanya terlihat sebagai titik di app Peta, dan hanya untuk teman yang mengizinkan lokasinya dilihat.

## 6. Alur Aksi Dunia (P6-04)
```
Klien: tekan cangkul di titik (x, z)
  → prediksi lokal (animasi + tanah gembur sementara)
  → kirim cmd {farm/till}
Server: validasi (pemilik lahan, jarak ≤ 2 m, energi, alat di inventori, tidak bentrok)
  → dispatcher (handler yang sama dengan klien) → state baru
  → patch ke semua pemain di cincin chunk itu → cmd:ack ok ke pengirim
Klien: ack ok → prediksi dikonfirmasi; ditolak → rollback + toast alasan
```
- Command dari banyak pemain diproses **berurutan** di satu antrean server (Room berjalan satu thread), jadi tidak ada balapan data.
- `cmdId` unik mencegah aksi dieksekusi dua kali saat kirim ulang.
- Kepemilikan: ladang, ternak & rumah milik pemain hanya bisa diubah pemiliknya (dan pasangan serumah, `16`). Pemain lain bisa melihat, tidak bisa memanen atau merusak.

## 7. Gerak yang Mulus (P6-01)
- Klien menggerakkan karakternya sendiri seketika (prediksi) dan mengirim `move` dengan nomor urut.
- Server mengecek kecepatan (maks. kecepatan × dt + 20%), tabrakan dasar & batas peta. Kalau tidak wajar, server mengirim posisi koreksi; klien menyesuaikan dengan halus.
- Pemain lain dirender **100 ms di belakang** (buffer snapshot + interpolasi). Jeda > 500 ms → karakter di-*snap*.
- Nama pemain tampil di atas kepala (bisa dimatikan di pengaturan).

## 8. Fitur Sosial Realtime
- Bubble chat di atas kepala + riwayat di app Chat (`32`).
- Emote cepat (tombol `F` / roda emote).
- **Ajak** (follow, bonceng, dansa, kencan, cutscene berdua) memakai `social:request` dengan konfirmasi (`16` §5). Pemain yang diblokir tidak bisa mengajak.
- **Rumah pemain** (P6-07): pintu terkunci. Tamu hanya bisa masuk kalau pemilik **sedang di rumah** dan sudah **menerima permintaan izin** setelah ditemui. Izin berlaku sampai tamu keluar atau pemilik mencabutnya.
- **Indikator arah** teman/pasangan di luar layar (panah kecil di pinggir layar).

## 9. Persistensi
- Server menandai data yang berubah (pemain, lahan, rumah, dunia) dan menyimpannya ke Postgres **tiap 30 detik**, saat pemain keluar, dan saat server dimatikan dengan rapi.
- Save pemain dan save dunia per server terpisah (`32` §4). Penulisan memakai versi (optimistic concurrency) supaya server lama yang tertinggal tidak menimpa data baru.
- Klien hanya menyimpan cache & pengaturan di IndexedDB, tidak pernah menulis save ke database.

## 10. Koneksi Putus (P6-09)
- **< 30 detik**: Colyseus menyambung ulang otomatis ke sesi yang sama. Command yang belum di-ack disimpan di antrean lokal dan dikirim ulang. UI menampilkan ikon "📶 Menyambung…", gerak tetap bisa (dikoreksi setelah tersambung).
- **> 30 detik**: karakter keluar dari dunia, klien menampilkan overlay "Koneksi putus. Progres aman, menyambung ulang…" lalu bergabung ulang dari langkah §3.3.
- Server di-restart (deploy): pemain menerima `kick` beralasan "Server diperbarui", save sudah tersimpan, klien bergabung ulang otomatis.

## 11. Keamanan & Anti-Curang
- Server otoritatif: uang, diamond, item & progres **hanya diubah server**. Klien tidak punya cara mengubah save.
- Semua Command divalidasi ulang di server dengan handler yang sama + cek kepemilikan, jarak, energi & isi inventori.
- Rate limit per klien: `move` 15/dtk, `cmd` 10/dtk, `chat` 1/dtk (burst 3). Lewat batas → pesan dibuang; berulang → kick + catatan pelanggaran untuk backoffice (P6B-07).
- Pemain yang saling blokir tidak saling menerima `pos`, `chat`, `emote` & voice (P6B-03).
- Token admin backoffice tidak pernah memberi kemampuan di dalam game.

## 12. Server Baru & Operasi
- Daftar server di tabel `world_servers` (`id`, `name`, `region`, `url`, `capacity`, `online`, `status`, `heartbeat_at`). Server memperbarui `online` & `heartbeat_at` tiap 15 detik.
- Menambah server: `npm run ops:server -- add` (membuat Fly Machine + baris `world_servers`). Tidak ada autoscaling sampai uji beban (P6-11) menunjukkan perlu.
- Pemain bisa pindah server dari menu: karakter, isi & dekor rumahnya ikut, kavlingnya dicarikan di kawasan yang sama di server tujuan (`14` §1).
- Pemantauan: health check Fly, log terstruktur, jumlah pemain & tick time rata-rata ditampilkan di backoffice (P6B-05).

## 13. Checklist Uji (E2E multi-pemain, P6-10)
- [ ] 3+ browser context login sebagai akun tes berbeda di server lokal
- [ ] Saling lihat gerak mulus di chunk yang sama, tidak menerima pemain di luar cincin 3×3
- [ ] Cangkul/tanam/panen tersinkron; panen ladang orang lain ditolak
- [ ] Rumah terkunci; masuk setelah izin pemilik, keluar saat izin dicabut
- [ ] Putus WiFi 10 detik → tersambung ulang, antrean terkirim
- [ ] Putus 1 menit → overlay → bergabung ulang dengan progres utuh
- [ ] Pemain yang diblokir tidak terlihat, tidak terdengar, tidak bisa chat
- [ ] Gerak terlalu cepat (bot curang) dikoreksi server dan tercatat
