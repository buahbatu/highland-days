# 15 · Karakter & Outfit

## 1. Buat Karakter ala The Sims (ADR-043)
Dilakukan **sekali saat pertama masuk** setelah daftar (P5-05, P7-03), sebelum memilih server. Penampilan bisa diubah lagi di salon/cermin dengan biaya; nama bisa diganti 1× per 30 hari nyata.

| Langkah | Pilihan |
|---|---|
| 1. Nama | Nama karakter (3–16 huruf), **unik** di seluruh game, disaring dari kata kasar & nama yang menyamar jadi admin/NPC |
| 2. Tubuh | Tipe tubuh & tinggi (beberapa varian), warna kulit 8+ tone |
| 3. Wajah | Bentuk wajah, mata (bentuk & warna), alis, hidung, mulut |
| 4. Rambut | 20+ gaya × palet warna; **hijab** opsional (beberapa gaya & warna, slot Kepala); kumis/jenggot opsional |
| 5. Baju awal | 3–4 set kasual dasar + kacamata opsional |
| 6. Sifat | 3 trait (`16` §3) + profil suara blip (`31` §1) |
| 7. Ulang tahun | Hari & musim **dalam game** (bukan tanggal lahir asli) |
| 8. Asal kawasan | Buahbatu, Dago, Lembang, … → rumah awal di sana (`14` §1) |

- Preview 3D berputar di tiap langkah, tombol **Acak** untuk inspirasi, dan semua pilihan bisa kembali ke langkah sebelumnya.
- **Tujuan: ekspresi diri & beragam.** Tidak ada karakter bawaan milik orang tertentu dan tidak ada fitur unggah foto wajah (privasi, ADR-043).
- Data karakter tersimpan di akun (`profiles.look`, `32` §3) dan dikirim server ke pemain lain di sekitar.

### Status (P1-04): karakter 3D (ADR-025)
Pemain & NPC memakai **Kenney Mini Characters (CC0)**: GLB bertulang dengan animasi (idle, walk, sprint, sit, pick-up, interact, emote, …) di `public/assets/models/characters/`. Tampilan per karakter = `model` + pewarnaan ulang sel palet `colormap.png` (`src/entities/player/appearance.ts`, `character.ts`). Sistem outfit P7 memakai pergantian model/part & palet, bukan layer spritesheet; bagian LPC di bawah usang dan direvisi saat P7.

## 2. Layered Sprite (Paper Doll)
Setiap karakter = tumpukan layer spritesheet dengan **frame layout identik** (standar LPC).

Urutan render (bawah → atas):
```
1 body → 2 eyes → 3 feet(shoes) → 4 legs(bottom) → 5 torso(top)
→ 6 outer(jacket) → 7 hair → 8 head(hat/hijab) → 9 face_acc(glasses) → 10 back_acc(bag)
```
- Semua layer memakai animasi yang sama: `idle`, `walk`, `run`, `use_tool` (hoe/water/swing), `carry`, `sit`, `sleep`, `ride`, `hug`, `emote_*`.
- Implementasi: setiap layer = sprite anak dalam 1 Container; semua di-play dengan key animasi yang sama + frame yang disinkronkan. **Optimasi**: komposit (bake) layer ke 1 RenderTexture saat outfit berubah, lalu animasikan hasil bake-nya.
- **Pewarnaan**: rambut & beberapa baju memakai palet/tint (atau palette swap shader) supaya 1 aset bisa banyak warna.
- Sumber: **Universal LPC Spritesheet Generator** → export per layer. Kredit wajib dicatat (lihat `42`).

## 3. Slot Outfit
| Slot | Contoh |
|---|---|
| Kepala | Topi, hijab, bando, helm |
| Atasan | Kaos, kemeja, blus, kebaya |
| Luaran | Jaket, hoodie, cardigan, jas |
| Bawahan | Jeans, rok, celana bahan |
| Sepatu | Sneakers, sandal, sepatu boots |
| Aksesoris wajah | Kacamata, masker |
| Aksesoris badan | Tas, jam, syal |
| **Set** | Dress/kebaya/jas pengantin, menimpa slot atas+bawah |

Contoh data (`outfits.json`):
```json
{
  "id": "jeans_cihampelas_blue",
  "slot": "bottom",
  "name": "Jeans Cihampelas Biru",
  "layers": { "legs": "lpc/legs/pants_jeans" },
  "tint": "#3b5b8c",
  "price": 85000,
  "shop": ["cihampelas_denim"],
  "tags": ["casual", "denim"],
  "warmth": 1,
  "rarity": "common"
}
```

## 4. Potret Dialog
- Potret pemain **dibuat otomatis** dari karakter buatan pemain (render kepala model 3D dengan 8 ekspresi: netral, senang, ketawa, malu, kaget, sedih, kesal, ngantuk; P7-04), diperbarui saat penampilan berubah.
- Potret NPC dibuat sekali per NPC dengan ekspresi yang sama.

## 5. Lemari & Preset
- Lemari di rumah: semua baju yang dimiliki, dengan filter per slot/tag/warna.
- **Preset outfit** (5 slot): "Kerja", "Kebun", "Ngedate", "Tidur", "Festival". Ganti preset sekali klik.
- Ganti baju hanya di rumah atau ruang ganti toko (biar realistis).

## 6. Belanja (ala GTA)
| Toko | Gaya | Harga |
|---|---|---|
| Cihampelas Denim | Jeans, jaket denim | Menengah |
| Factory Outlet "FO Dago" | Kasual, hoodie | Murah–menengah |
| Butik Braga | Formal, pesta | Mahal |
| Pasar Baru | Kain, kebaya, batik | Murah |
| Penjahit Neng Lilis | Ubah warna / jahit custom | Biaya jasa |
| Toko Online (HP) | Rotasi mingguan | Bervariasi |

- **Ruang ganti**: preview di karakter (dengan rotasi 4 arah) sebelum membeli.
- **Diskon** saat festival tertentu; **stok rotasi** per musim.
- **Item langka**: hadiah festival, achievement, quest romantis.

## 7. Fitur Sosial 💗
- **Hadiahkan baju** ke teman atau pasangan: beli, bungkus, lalu kirim lewat kotak pos atau berikan langsung (ajak → terima). Penerima mendapat notifikasi dan bisa memakainya. Poin Pertemanan/Romansa naik.
- **Outfit couple**: set yang dibeli sepasang; kalau dipakai bersamaan saat berdekatan dengan pasangannya, dapat moodlet "Kembaran 💞".
- **Outfit terlihat semua orang**: perubahan baju dikirim server ke pemain di sekitar (`30` §4).

## 8. Efek Gameplay (ringan)
- `warmth`: musim dingin tanpa baju hangat → moodlet "Kedinginan".
- Baju kerja sesuai → performa karier +.
- Baju festival → bonus di lomba/festival tertentu.
- Tidak ada statistik tempur. Baju utamanya untuk ekspresi diri.
