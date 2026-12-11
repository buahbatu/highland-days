# 19 · Quest, Cerita, Event & Festival

## 1. Jenis Quest
| Jenis | Sumber | Contoh | Hadiah utama |
|---|---|---|---|
| 📖 **Utama** | Cerita (bab) | "Pendatang Baru": sewa plot di Kebun Warga | Membuka sistem/area |
| 📋 **Umum** | Papan warga (Alun-alun), NPC | "Antar 5 telur ke Bu Euis" | Uang, item, hati NPC |
| 💗 **Romantis** | Tahap hubungan dengan pemain lain, app Chat | "Kasih bunga ke {partner} 3 hari berturut-turut" | Romansa, foto album |
| 🎂 **Ultah** | Ulang tahun karakter (tanggal game) | "Siapkan pesta kejutan untuk {partner}" | Item & foto spesial |
| 🗓️ **Harian** | App Quest (3/hari) | "Panen 10 sayur", "Ngobrol dengan 3 warga" | Uang kecil, XP |
| 🍂 **Musiman** | Awal musim | "Kumpulkan 4 jenis bunga semi" | Item langka |
| 🏛️ **Proyek Kota** | Pak RT | Bundle Revitalisasi (`21`) | Area/fitur baru |
| 🤫 **Rahasia** | Tersembunyi di dunia | "Temukan surat di bawah pohon Tahura" | Item langka, easter egg |
| 🤝 **Co-op** | 2–4 pemain berdekatan | "Angkat lemari berdua", "Dansa di festival", "Panen raya bareng" | Bonus besar |
| 🌏 **Server** | Seluruh pemain di satu server | "Kumpulkan 5.000 sayur untuk Seren Taun" | Hadiah untuk semua yang ikut + dekorasi kota |

## 2. Quest Engine
### Struktur data (`src/content/quests/*.json`)
```json
{
  "id": "rom_flowers_3days",
  "type": "romance",
  "title": "Bunga Tiap Pagi",
  "description": "Kasih bunga ke {partner} tiga hari berturut-turut.",
  "giver": "phone",
  "prerequisites": { "stageMin": 3, "questsDone": ["main_ch3_start"] },
  "objectives": [
    { "id": "o1", "kind": "give_item_to_partner", "itemTag": "flower", "count": 3, "consecutiveDays": true }
  ],
  "rewards": [
    { "kind": "romance", "amount": 10 },
    { "kind": "photo_frame", "frameId": "frame_first_flower" }
  ],
  "coop": false,
  "repeatable": false,
  "expiresInDays": null
}
```

### Jenis objective
`collect_item`, `deliver_item`, `talk_to`, `reach_location`, `harvest`, `catch_fish`, `cook`, `craft`, `buy`, `earn_money`, `wear_outfit`, `take_photo_at`, `interact_partner`, `spend_time_with_partner` (menit berdekatan), `meet_players` (kenalan dengan N pemain), `coop_with`, `reach_stage`, `reach_hearts`, `donate`, `minigame_score`, `custom_flag`.

### State machine
```
locked → available → active → (objectives progress) → completed → reward_claimed
                         └──→ failed/expired (hanya quest harian/berbatas waktu)
```
- Progres objective di-update lewat **GameEvent** (bukan polling).
- Quest co-op: progres dihitung dari aksi semua pemain yang tergabung. Quest server: progres gabungan seluruh pemain di server, dihitung server.
- Semua progres quest disimpan & divalidasi **server** (`30` §6).
- Quest log tampil di **app Quest** di HP, dengan maksimal 1 quest yang "dilacak" di HUD.

## 3. Cerita Utama (fiksi, sama untuk semua pemain)
Cerita utama bisa dimainkan **sendiri** sampai tamat. Romansa adalah jalur terpisah yang terbuka saat pemain menjalin hubungan dengan pemain lain, bukan syarat tamat.

| Bab | Judul | Inti | Membuka |
|---|---|---|---|
| 1 | Pendatang Baru | Tiba di Bandung, menempati rumah kecil di asal kawasan, kenal tetangga NPC | Rumah, toko, HP |
| 2 | **Kenalan** | Pak RT mengajak ikut **Kebun Warga** Lembang: quest "kenalan dengan 3 pemain" (sapa, bantu siram plot sebelah, tukar bibit). Kalau server sepi, cukup kenalan dengan warga NPC + 1 pemain kapan saja | Farming, app Kontak & Chat |
| 3 | Ngopi di Braga | Kerja paruh waktu di kafe Teh Rina, ngopi bareng teman | Karier, kencan |
| 4 | Bandung Butuh Kita | Proyek Revitalisasi dimulai: donasi bersama seluruh server | Area lanjutan |
| 5 | Rumah Kita | Renovasi, KPR, dekor | Tanah, rumah impian |
| 6 | Legenda Tanah Sunda | Abah Karta & Situ Patenggang, Tangkuban, Saung Udjo | Area & festival lanjutan |
| ∞ | Highland Days | Sandbox | — |

### Jalur Hati (antar pemain, opsional)
Terbuka per pasangan pemain sesuai tahap hubungan (`16` §4). Tiap bab berisi 2–4 quest + 1 cutscene berdua.
| Bab | Judul | Tahap | Inti |
|---|---|---|---|
| H1 | Kebetulan yang Disengaja | Kenalan → Teman | Ngopi pertama, foto bareng pertama |
| H2 | Sore di Dago | PDKT | Jalan sore, kencan, quest romantis |
| H3 | Nyatain Perasaan | Pacaran | Nembak & jadian 💗 |
| H4 | **Jarak & Rindu** | Pacaran (wajib sekali per pasangan, ADR-052) | Salah satu dapat dinas ke **Kota Rantau**: LDR sungguhan sampai tugas dinasnya beres, lalu ketemu lagi di stasiun/bandara |
| H5 | Cincin dari Braga | Tunangan | Pilih cincin bersama, lamaran |
| H6 | Hari Bahagia | Menikah | Urus berkas, anggaran, pernikahan & bulan madu |
| H7 | Keluarga Kecil | Orang Tua (opsional, `17`) | Anak pertama |

### Jarak & Rindu: LDR (ADR-052)
Pasangan benar-benar **tidak bisa bertemu** selama satu pemain dinas, walau main di game yang sama.
- **Kota Rantau**: dunia terpisah (peta & instance server sendiri). Pemain yang dinas pindah ke sana; pasangannya tetap di Bandung. Teleport, kunjungan, dan travel ke Kota Rantau **tertutup** bagi pasangannya sampai dinas selesai.
- **Pemicu**: (1) **H4 wajib sekali** per pasangan, dimulai saat tahap Pacaran setelah keduanya punya karier; yang berangkat dipilih berdua (atau acak kalau tidak sepakat dalam 3 hari game). (2) **Dinas pilihan** berulang: tawaran dari karier (terutama Penerbangan, Teknologi, Media, Agribisnis Lv6+) yang baru bisa diterima kalau pasangan menyetujui di HP.
- **Selesai = kerjaan beres**, bukan sekadar waktu habis: daftar tugas dinas 4–6 quest (proyek di Kota Rantau, laporan, rapat, kirim hasil). Ada batas lunak 7–14 hari game; lewat batas itu tugas dipermudah, tidak pernah gagal atau dihukum.
- **Yang tetap bisa**: telepon & video call (P11), chat, kirim paket/surat (sampai besok pagi), foto langit yang sama (bulan/hujan meteor terlihat di kedua dunia), hitung mundur di HP.
- **Quest pasangan yang tinggal**: rawat kebun & ternak berdua sendirian, rapikan rumah, siapkan kejutan penyambutan.
- **Ketemu lagi**: cutscene berdua di Stasiun Bandung/Bandara Husein + foto Album + bonus hubungan + gelar "Setia Menanti". Tanpa penurunan poin hubungan selama LDR.

- Momen penting (kenalan, jadian, lamaran) otomatis difoto ke **Album** kedua pemain; foto ini juga bahan "video perjalanan cinta" di resepsi (`16` §4).

## 4. Cutscene Engine
Script JSON berurutan. Cutscene sendiri dijalankan di klien; **cutscene berdua/bersama** diatur server dunia supaya langkahnya serempak di semua peserta (`30` §4):
```json
{
  "id": "cs_first_coffee",
  "participants": ["p1", "p2"],
  "steps": [
    { "op": "fade", "to": "black", "ms": 500 },
    { "op": "teleport", "who": "p1", "area": "braga", "spawn": "cafe_seat_left" },
    { "op": "teleport", "who": "p2", "area": "braga", "spawn": "cafe_seat_right" },
    { "op": "fade", "to": "clear", "ms": 500 },
    { "op": "music", "key": "theme_meet" },
    { "op": "emote", "who": "p2", "emote": "happy" },
    { "op": "say", "who": "p2", "portrait": "blush", "text": "Kopinya enak ya di sini." },
    { "op": "choice", "who": "p1", "options": [
      { "text": "Apalagi ngopinya bareng kamu 😄", "set": { "flag.coffee_sweet": true } },
      { "text": "Iya, aku sering ke sini.", "set": { "flag.coffee_friendly": true } }
    ]},
    { "op": "photo", "frame": "first_coffee" },
    { "op": "end" }
  ]
}
```
Operasi: `fade`, `teleport`, `walk`, `face`, `emote`, `say`, `choice`, `camera`, `music`, `sfx`, `wait`, `photo` (simpan ke album semua peserta), `photo_reel` (putar rangkaian foto album), `set`, `give`, `end`.
- `p1`/`p2` diisi pemain yang memicu & pasangannya. Teks `say` untuk pemain memakai nama karakter masing-masing.
- Cutscene bersama hanya bisa dimulai saat semua peserta online, berdekatan, dan menekan "Mulai".
- **Skip**: hanya jika **semua peserta** setuju (atau saat ditonton ulang dari album). Peserta yang keluar di tengah → cutscene berakhir rapi tanpa kehilangan progres.

## 5. Festival (2 per musim)
| Musim | Hari | Festival | Aktivitas |
|---|---|---|---|
| Semi | 13 | 🌸 Festival Bunga | Pameran bunga, kontes, dansa bunga (co-op) |
| Semi | 24 | 🍵 Pesta Teh Ciwidey | Petik teh cepat, cicip teh |
| Panas | 11 | 🇮🇩 Lomba 17-an | Balap karung, makan kerupuk, panjat pinang (co-op) |
| Panas | 28 | 🎆 Malam Kembang Api | Nonton berdua di Dago, momen romantis besar |
| Gugur | 16 | 🌾 Seren Taun | Festival panen Sunda, kontes hasil panen & ternak |
| Gugur | 22 | 🍢 Festival Kuliner Braga | Lomba masak, cicip makanan |
| Dingin | 8 | 🏮 Festival Lampion | Terbangkan lampion dengan harapan (tulisan pemain, disaring kata kasar & bisa dilaporkan) |
| Dingin | 28 | 🎇 Malam Tahun Baru | Hitung mundur di Alun-alun, ringkasan tahun |

- Festival berlangsung serempak untuk **semua pemain di server** (hari game yang sama, `11`); 1 hari game = 1 jam nyata, jadi tiap festival berlangsung ±1 jam nyata dan berulang tiap tahun game (±4,7 hari nyata). App Kalender menampilkan jadwal festival dalam jam nyata supaya pemain bisa janjian datang bareng.
- Hari festival: toko tutup, NPC berkumpul, cuaca dipaksa cerah. Lomba festival punya papan peringkat per server.
- Festival menawarkan item & baju eksklusif.

## 6. Event Tanggal Nyata & Ulang Tahun Karakter
- **Event dunia nyata** (jam server, sama untuk semua pemain): Tahun Baru, Agustusan (17 Agustus), Ramadan & Lebaran, Natal, Hari Valentine. Dekorasi kota, quest & item edisi terbatas selama periode itu (`11` §7).
- **Ulang tahun karakter** (hari & musim game yang dipilih pemain, `15` §1): kue di rumah, ucapan dari NPC dekat, dan quest **"Pesta Kejutan"** yang hanya muncul di HP **teman & pasangan** pemain itu (yang berulang tahun tidak melihatnya).
- Tidak ada event yang memakai tanggal, nama, atau kisah orang sungguhan.

## 7. Event Acak Harian
Maksimal 1 event per hari (`random-events.json`), dengan bobot sesuai kondisi:
| Event | Kondisi |
|---|---|
| Pasar kaget di Alun-alun | Sabtu |
| Si Oren datang ke rumah | Acak |
| NPC minta tolong (quest kilat) | Acak |
| Pelangi setelah hujan (foto langka) | Setelah hujan |
| Meteor (bintang jatuh, buat harapan, satu server melihatnya) | Malam cerah, langka |
| Tamu dari kampung (dapat hadiah) | Setelah nikah |
| Kebun didatangi burung (usir!) | Panas |
| Pemadaman listrik, candle light dinner 💗 | Badai, setelah nikah |
