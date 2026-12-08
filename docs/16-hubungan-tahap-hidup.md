# 16 · Kebutuhan, Mood & Tahap Hubungan

> Inti "The Sims" di game ini: kalian mulai sebagai **orang asing yang sama-sama lajang**, lalu hubungan tumbuh lewat interaksi nyata antar dua pemain.

## 1. Kebutuhan (Needs)
| Need | Turun karena | Naik dengan |
|---|---|---|
| ⚡ Energi | Kerja, alat, jalan jauh | Tidur, duduk, makanan tertentu |
| 🍜 Lapar | Waktu (pelan) | Makan |
| 💬 Sosial | Lama tidak ngobrol | Ngobrol dengan NPC/pasangan |
| 🎈 Hiburan | Kerja terus-menerus | Minigame, TV, festival, kencan |

- Rentang 0–100. Turun pelan (jangan bikin repot).
- Need rendah **tidak membunuh**; efeknya: XP lebih kecil, performa kerja turun, beberapa interaksi tidak tersedia.
- Energi 0 → jalan pelan; jam 02:00 → pingsan (`11` §3).

## 2. Mood & Moodlet
Mood (😄 Bahagia / 🙂 Baik / 😐 Biasa / 😞 Sedih / 😤 Kesal / 😴 Lelah) dihitung dari need + **moodlet** aktif.

| Contoh moodlet | Efek | Durasi |
|---|---|---|
| "Habis Kencan" 💗 | +20 | 1 hari |
| "Rumah Cantik" | +10 | Selama di rumah |
| "Kehujanan" | −10 | 3 jam |
| "Kembaran" 💞 | +15 | Selama memakai outfit couple |
| "Kangen" 🥺 | −5, tapi interaksi romantis ×2 poin | Pasangan offline > 2 hari nyata |
| "Kenyang Batagor" | +5 Energi regen | 4 jam |

Mood memengaruhi: XP, performa karier, ketersediaan interaksi tertentu, dan dialog NPC.

## 3. Trait & Aspirasi
**Trait** (pilih 3 di awal):
| Trait | Efek |
|---|---|
| Romantis | Interaksi romantis +poin |
| Rajin | Energi alat −1 |
| Foodie | Efek masakan +50% |
| Petualang | Bonus eksplorasi & mancing |
| Kreatif | XP karier Kreatif +, dekor rumah skor + |
| Ramah | Pertemanan NPC naik lebih cepat |
| Santai | Mood tidak gampang turun |
| Pecinta Hewan | Hati ternak & peliharaan naik lebih cepat |

**Aspirasi** (tujuan hidup, ala Sims): pilih 1, bisa diganti. Masing-masing punya 4 tingkat milestone dengan hadiah unik.
- 🌾 *Raja/Ratu Tani Lembang*, ☕ *Pengusaha Kafe*, 🏠 *Rumah Impian*, 👨‍👩‍👧 *Keluarga Bahagia*, 🗺️ *Penjelajah Bandung*, 🎨 *Seniman Braga*

## 4. Meter Hubungan Antar Pemain
Ada **dua meter**:
- 🤝 **Pertemanan** (0–100)
- 💗 **Romansa** (0–100), mulai terbuka setelah tahap PDKT

Poin didapat dari interaksi, aktivitas bareng, hadiah, quest romantis, dan bonus waktu online bersama.

### Tahap Hubungan
| # | Tahap | Syarat naik ke tahap berikutnya | **Gate event** (wajib berdua online) |
|---|---|---|---|
| 0 | Orang Asing | Bertemu pertama kali | *"Kebetulan di Kebun Warga"* |
| 1 | Kenalan | Pertemanan ≥ 20 | *"Tukar nomor HP"*: app Chat terbuka |
| 2 | Teman | Pertemanan ≥ 45 | *"Ngopi pertama di Braga"* |
| 3 | PDKT | Pertemanan ≥ 65, Romansa ≥ 20 | *"Jalan sore ke Dago"* |
| 4 | Pacaran | Romansa ≥ 50 + quest "Nyatain Perasaan" | *"Nembak"* (lokasi dipilih pemain) |
| 5 | Tunangan | Romansa ≥ 80 + punya cincin + tahap 4 minimal 1 musim + **Restu orang tua Pemain B ≥ 6 hati** (`18`) | *"Minta Restu"* di Buahbatu → *"Lamaran"* (lihat `19`) |
| 6 | Menikah | Persiapan pernikahan selesai | *"Hari Bahagia"* |
| 7 | Orang Tua | Keputusan bersama (`17`) | *"Kabar Bahagia"* |

### Nembak, Lamaran & Jeda Waktu (permintaan user, 2026-11-24: "bener-bener seperti real life")
- **Tidak ada jalan pintas ke menikah.** Setiap tahap punya **durasi minimal** (hari game) selain syarat meter, supaya terasa seperti hubungan sungguhan: Teman → PDKT min. 7 hari, PDKT → Pacaran min. 7 hari di tahap PDKT, Pacaran → Tunangan min. 1 musim (28 hari), Tunangan → Menikah min. 14 hari (persiapan). Angka final di `config/balance.ts` (P9-07).
- **Nembak (PDKT → Pacaran)**: **siapa saja boleh nembak duluan**, Pemain B maupun pemain A. Syarat: Romansa ≥ 50, sudah lewat durasi minimal PDKT, **membawa bunga** (item buket; bunga favorit penerima memberi bonus), dan memilih tempat & waktu (cutscene *"Nembak"*, wajib berdua online).
- **Penerima memilih**: **Terima** (jadian 💗, kenangan terbuka) · **"Aku butuh waktu dulu"** (jawaban ditunda, ditanya lagi setelah 3 hari game) · **Tolak** dengan halus. Ditolak **tidak menurunkan tahap** dan romansa hanya turun sedikit (pilar tanpa hukuman berat); boleh mencoba lagi setelah **jeda 7 hari game** dengan bunga baru.
- **Lamaran (Pacaran → Tunangan)**: sama-sama bisa melamar; butuh cincin, Restu orang tua Pemain B, dan durasi pacaran; bisa diterima, ditunda, atau ditolak dengan jeda yang sama.
- **Menikah**: setelah tunangan & persiapan selesai (gedung, undangan, baju; `19`).
- **Persiapan nikah tidak instan (masukan user 2026-12-08)**, dimainkan **berdua** supaya seru untuk pasangan:
  1. **Urus berkas** dulu: ke **KUA** (akad di masjid/KUA) atau **Catatan Sipil/Dukcapil** (pemberkatan di gereja). Tanpa berkas, tanggal nikah belum bisa dipesan.
  2. **Rencana anggaran (budget plan) bersama**: pilih paket **katering**, **WO** (wedding organizer), dekorasi, undangan, baju/riasan, dokumentasi, suvenir. Total dibandingkan dengan dompet bersama/tabungan; kalau kurang, nabung dulu atau pilih paket lebih sederhana. Keputusan butuh persetujuan kedua pemain.
  3. **Tempat**: **masjid**, **gereja**, atau **gedung serbaguna/aula** (resepsi). Tempat ibadah & aula bisa dipakai untuk nikah.
  4. Hari H: upacara + resepsi sesuai pilihan paket (tamu = NPC yang dekat), lalu bulan madu.
  5. **Resepsi ada "movie"-nya (masukan user 2026-12-08)**: cutscene sinematik (akad/pemberkatan, masuk pelaminan, salaman tamu, foto bersama; tidak bisa di-skip, P8-09) + **video perjalanan cinta** di layar resepsi yang otomatis dirangkai dari momen selama main (foto in-game, pertama kenal, jadian, lamaran).
- Meter tidak turun drastis. Hanya ada **decay** sangat kecil kalau lama tidak berinteraksi, dan tidak pernah membuat tahap turun.
- Tahap 1–4 dibumbui **kenangan asli kalian** (`43`).

## 5. Interaksi (menu ala Sims)
Klik/tap pasangan → muncul menu radial berdasarkan kategori. Interaksi yang tersedia bergantung pada **tahap** & **mood**.

| Kategori | Interaksi (tahap minimal) |
|---|---|
| 😊 Ramah | Sapa (0), Ngobrol (0), Cerita hari ini (1), Bercanda (1), Puji outfit (2) |
| 😜 Usil | Kagetin (2), Cubit pipi (3), Tebak-tebakan garing (2) |
| 💗 Romantis | Gombal (3), Pegang tangan (4), Peluk (4), Cium pipi (4), Pelukan lama (5), Dansa (4) |
| 🎯 Ajak | Jalan bareng/follow (1), Makan bareng (2), Bonceng (2), Foto bareng (1), Kencan (3) |
| 🎁 Hadiah | Beri item, beri baju, beri bunga (0) |
| 🗣️ Serius | Ngobrol masa depan (4), Rencana nikah (5), Rencana anak (6) |

### Model "Ajak → Terima/Tolak"
Karena dua-duanya manusia, interaksi fisik dan ajakan memakai **konfirmasi**:
1. Pemain A memilih "Peluk".
2. Di layar B muncul bubble: "*A pengen meluk kamu 🤗* [Terima] [Nanti dulu]".
3. Terima → animasi berdua + poin. "Nanti dulu" → respons lucu, tanpa penalti besar.

Interaksi ringan (sapa, puji) tidak perlu konfirmasi.

### Saat pasangan offline
- Karakter pasangan tampil **tidur di rumahnya** (atau tidak muncul sebelum tinggal serumah).
- Bisa: tinggalkan surat/voice note di kotak pos, siram tanaman pasangan, siapkan kejutan (taruh hadiah di rumahnya), atau ngobrol dengan karakter tidur (lucu, ada respons mengigau 😴).
- **Bonus Kangen**: saat bertemu lagi setelah lama tidak online bareng, interaksi pertama dapat poin ganda.

## 6. Aktivitas Kencan
| Kencan | Lokasi | Isi |
|---|---|---|
| Ngopi | Kafe Braga | Pilih menu, ngobrol (pilihan topik) |
| City light | Bukit Dago (malam) | Duduk berdua, cutscene kecil |
| Petik stroberi | Lembang/Ciwidey | Minigame kerja sama |
| Kuliner malam | Alun-alun | Jajan, nilai makanan |
| Nonton angklung | Saung Udjo | Minigame ritme duet |
| Perahu | Situ Patenggang | Mendayung berdua |
| Festival | Sesuai kalender | Aktivitas khusus festival |

Kencan berhasil → moodlet "Habis Kencan", Romansa +, dan foto otomatis masuk **Album**.

## 7. Konflik Kecil (opsional, ringan)
Event acak kecil seperti "Lupa jemput" atau "Rebutan remote TV" yang diselesaikan dengan pilihan dialog lucu. **Bukan** drama berat. Bisa dimatikan di pengaturan.
