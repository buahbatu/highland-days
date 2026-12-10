# 16 · Kebutuhan, Mood & Tahap Hubungan

> Inti "The Sims" di game ini: setiap pemain mulai **lajang**, lalu bertemu pemain lain di dunia bersama. Hubungan tumbuh lewat interaksi nyata antar pemain. **Romansa hanya antar pemain** (NPC adalah warga & teman, ADR-043). Semua aturan berlaku sama untuk semua pemain, tidak ada pemain khusus.

## 1. Kebutuhan (Needs)
| Need | Turun karena | Naik dengan |
|---|---|---|
| ⚡ Energi | Kerja, alat, jalan jauh | Tidur, duduk, makanan tertentu |
| 🍜 Lapar | Waktu (pelan) | Makan |
| 💬 Sosial | Lama tidak ngobrol | Ngobrol dengan NPC/pasangan |
| 🎈 Hiburan | Kerja terus-menerus | Minigame, TV, festival, kencan |

- Rentang 0–100. Turun pelan (jangan bikin repot).
- Need rendah **tidak membunuh**; efeknya: XP lebih kecil, performa kerja turun, beberapa interaksi tidak tersedia.
- Energi 0 → jalan pelan sampai istirahat; tidak ada pingsan (`11` §3).
- **Sudah ada (P2-04b)**: Energi saja (turun per waktu, lebih cepat setelah 24:00; naik saat tidur di kasur), bar di HUD, jalan ×0,6 saat 0. Detail & angka: `11` §3. Need lain, sumber energi dari kerja/alat/makanan, dan mood menyusul (P3-04, P9-01).

## 2. Mood & Moodlet
Mood (😄 Bahagia / 🙂 Baik / 😐 Biasa / 😞 Sedih / 😤 Kesal / 😴 Lelah) dihitung dari need + **moodlet** aktif.

| Contoh moodlet | Efek | Durasi |
|---|---|---|
| "Habis Kencan" 💗 | +20 | 1 hari |
| "Rumah Cantik" | +10 | Selama di rumah |
| "Kehujanan" | −10 | 3 jam |
| "Kembaran" 💞 | +15 | Selama memakai outfit couple |
| "Kangen" 🥺 | −5, tapi interaksi romantis ×2 poin | Pasangan (tahap Pacaran ke atas) tidak online bersama > 2 hari nyata |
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
Setiap **pasangan dua pemain** yang pernah berinteraksi punya catatan hubungan sendiri (tabel `relationships` & `friendships`, `32` §3), dengan **dua meter**:
- 🤝 **Pertemanan** (0–100)
- 💗 **Romansa** (0–100), mulai terbuka setelah tahap PDKT

Poin didapat dari interaksi, aktivitas bareng, hadiah, quest romantis, dan waktu online bersama di dekat satu sama lain. Semua poin dihitung **server** (tidak bisa dicurangi klien).

### Tahap Hubungan
| # | Tahap | Syarat naik ke tahap berikutnya | **Gate event** (keduanya online & berdekatan) |
|---|---|---|---|
| 0 | Orang Asing | Saling **Kenalan** (keduanya menekan "Kenalan") | *"Kenalan"*: nama & profil singkat saling terbuka |
| 1 | Kenalan | Pertemanan ≥ 20 | *"Tukar kontak"*: jadi **teman** (app Chat & Telepon terbuka untuk berdua) |
| 2 | Teman | Pertemanan ≥ 45 | *"Ngopi pertama"* (di kafe mana saja) |
| 3 | PDKT | Pertemanan ≥ 65, Romansa ≥ 20, keduanya memilih "Mau PDKT" | *"Jalan sore"* (tempat dipilih pemain) |
| 4 | Pacaran | Romansa ≥ 50 + **Nembak** diterima | *"Nembak"* (lokasi dipilih pemain) |
| 5 | Tunangan | Romansa ≥ 80 + cincin + Pacaran minimal 1 musim + **Lamaran** diterima | *"Lamaran"* (lihat `19`) |
| 6 | Menikah | Persiapan pernikahan selesai | *"Hari Bahagia"* |
| 7 | Orang Tua | Keputusan bersama (`17`) | *"Kabar Bahagia"* |

### Aturan Hubungan di Dunia Publik
- **Pertemanan tidak terbatas**: boleh berteman & PDKT dengan banyak pemain.
- **Pacaran, Tunangan & Menikah eksklusif**: masing-masing pemain hanya bisa berada di salah satu tahap itu dengan **satu** pemain pada satu waktu. Nembak ke orang lain saat masih pacaran tidak tersedia.
- **Semua naik tahap butuh persetujuan kedua pihak**; naik tahap tidak pernah terjadi otomatis.
- **Putus / berpisah** bisa dilakukan **satu pihak** kapan saja dari app Kontak (keamanan pemain lebih penting dari cerita). Tidak ada hukuman berat: tahap kembali ke Teman, romansa direset ke 0, jeda **3 hari game** sebelum bisa PDKT lagi dengan siapa pun. Setelah menikah, berpisah juga mengembalikan rumah, dompet & anak sesuai `14` §1 dan `17` §1.
- **Blokir** (`31` §5) otomatis mengakhiri hubungan romantis dengan pemain itu dan menyembunyikan satu sama lain.
- Pengaturan privasi: "Siapa yang boleh mengajak kenalan/PDKT" = Semua / Hanya teman / Tidak ada.

### Nembak, Lamaran & Jeda Waktu ("bener-bener seperti real life", masukan user 2026-11-24)
- **Tidak ada jalan pintas ke menikah.** Setiap tahap punya **durasi minimal** (hari game; 1 hari game = 1 jam nyata, `11`) selain syarat meter: Teman → PDKT min. 7 hari, PDKT → Pacaran min. 7 hari di tahap PDKT, Pacaran → Tunangan min. 1 musim (28 hari), Tunangan → Menikah min. 14 hari (persiapan). Selain itu ada **minimal waktu online bersama** (berdekatan) per tahap, supaya hubungan tidak bisa dicapai hanya dengan menunggu. Angka final di `config/balance.ts` (P9-07).
- **Nembak (PDKT → Pacaran)**: **siapa saja boleh nembak duluan**. Syarat: Romansa ≥ 50, sudah lewat durasi minimal PDKT, **membawa bunga** (item buket; bunga favorit penerima memberi bonus), dan memilih tempat & waktu (cutscene *"Nembak"*, keduanya online).
- **Penerima memilih**: **Terima** (jadian 💗) · **"Aku butuh waktu dulu"** (ditanya lagi setelah 3 hari game) · **Tolak** dengan halus. Ditolak **tidak menurunkan tahap** dan romansa hanya turun sedikit (pilar tanpa hukuman berat); boleh mencoba lagi setelah **jeda 7 hari game** dengan bunga baru. Penolakan tidak pernah diumumkan ke pemain lain.
- **Lamaran (Pacaran → Tunangan)**: sama-sama bisa melamar; butuh cincin & durasi pacaran; bisa diterima, ditunda, atau ditolak dengan jeda yang sama.
- **Menikah**: setelah tunangan & persiapan selesai (gedung, undangan, baju; `19`).
- **Persiapan nikah tidak instan (masukan user 2026-12-08)**, dimainkan **berdua**:
  1. **Urus berkas** dulu: ke **KUA** (akad di masjid/KUA) atau **Catatan Sipil/Dukcapil** (pemberkatan di gereja). Tanpa berkas, tanggal nikah belum bisa dipesan.
  2. **Rencana anggaran (budget plan) bersama**: pilih paket **katering**, **WO** (wedding organizer), dekorasi, undangan, baju/riasan, dokumentasi, suvenir. Total dibandingkan dengan tabungan berdua; kalau kurang, nabung dulu atau pilih paket lebih sederhana. Keputusan butuh persetujuan kedua pemain.
  3. **Tempat**: **masjid**, **gereja**, atau **gedung serbaguna/aula** (resepsi).
  4. **Undangan**: pasangan bisa mengundang **teman-teman pemain** (notifikasi + penanda di peta) selain NPC; tamu pemain yang datang ikut di cutscene & foto bersama.
  5. Hari H: upacara + resepsi sesuai paket, lalu bulan madu.
  6. **Resepsi ada "movie"-nya (masukan user 2026-12-08)**: cutscene sinematik (akad/pemberkatan, masuk pelaminan, salaman tamu, foto bersama; tidak bisa di-skip, P8-09) + **video perjalanan cinta** di layar resepsi yang dirangkai otomatis dari momen keduanya selama main (foto in-game, saat kenalan, jadian, lamaran).
- Meter tidak turun drastis. Hanya ada **decay** sangat kecil kalau lama tidak berinteraksi, dan tidak pernah membuat tahap turun.

## 5. Interaksi (menu ala Sims)
Klik/tap pemain lain → muncul menu radial berdasarkan kategori. Interaksi yang tersedia bergantung pada **tahap hubungan dengan pemain itu** & **mood**.

| Kategori | Interaksi (tahap minimal) |
|---|---|
| 😊 Ramah | Sapa (0), Ngobrol (0), Cerita hari ini (1), Bercanda (1), Puji outfit (2) |
| 😜 Usil | Kagetin (2), Cubit pipi (3), Tebak-tebakan garing (2) |
| 💗 Romantis | Gombal (3), Pegang tangan (4), Peluk (4), Cium pipi (4), Pelukan lama (5), Dansa (4) |
| 🎯 Ajak | Jalan bareng/follow (1), Makan bareng (2), Bonceng (2), Foto bareng (1), Kencan (3) |
| 🎁 Hadiah | Beri item, beri baju, beri bunga (0) |
| 🗣️ Serius | Ngobrol masa depan (4), Rencana nikah (5), Rencana anak (6) |

### Model "Ajak → Terima/Tolak"
Karena lawannya manusia sungguhan, **semua interaksi fisik, romantis & ajakan memakai konfirmasi**:
1. Pemain memilih "Peluk".
2. Di layar pemain lain muncul bubble: "*{nama} pengen meluk kamu 🤗* [Terima] [Nanti dulu]".
3. Terima → animasi berdua + poin. "Nanti dulu" → respons lucu, tanpa penalti apa pun.

- Interaksi ringan (sapa, puji) tidak perlu konfirmasi, tetapi bisa dibisukan/diblokir.
- Interaksi romantis hanya tersedia sesuai **tahap hubungan dengan pemain itu** (tabel di atas), jadi orang asing tidak bisa mengirim interaksi romantis.
- Ajakan yang ditolak 3 kali berturut-turut dari orang yang sama → ajakan berikutnya dari dia otomatis disembunyikan selama 1 hari nyata (anti-ganggu).

### Saat pasangan offline
- Pemain offline **tidak tampil** di dunia bersama. Rumahnya tetap ada; pasangan serumah tetap bisa masuk.
- Bisa: tinggalkan surat/voice note di kotak pos, siram tanaman pasangan (kalau serumah atau sudah diberi izin kebun), siapkan kejutan (taruh hadiah di rumah bersama).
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

Kencan berhasil → moodlet "Habis Kencan", Romansa +, dan foto otomatis masuk **Album** kedua pemain. Kencan bisa dengan pemain di tahap PDKT ke atas; pemain lain di sekitar tetap terlihat (dunia bersama), tetapi bisa memakai mode "Jangan ganggu" sementara kencan (ajakan dari orang lain disembunyikan).

## 7. Konflik Kecil (opsional, ringan)
Event acak kecil untuk pasangan serumah seperti "Lupa jemput" atau "Rebutan remote TV" yang diselesaikan dengan pilihan dialog lucu. **Bukan** drama berat. Bisa dimatikan oleh salah satu pemain di pengaturan.
