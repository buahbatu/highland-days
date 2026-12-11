# P1B-28 · Render pembanding: bangunan menapak tanah tanpa celah tanggung

Kiri = sebelum, kanan = sesudah. Kamera game biasa, jam 10.00.

1. `1-rumah-trotoar.jpg`: rumah di samping pos ronda kawasan Buahbatu. Sebelumnya ada jalur rumput tipis antara alas rumah dan trotoar; sekarang paving trotoar menyambung sampai alas rumah (termasuk sisi samping & pos ronda).
2. `2-warung-setapak.jpg`: warung Lembang. Rumput 0,6 m di depan warung kini menjadi tanah yang menyambung ke jalan setapak, begitu juga muka rumah di sebelahnya.
3. `3-kandang-halaman.jpg`: kandang Sapi Perah. Sisi depan & belakang yang berjarak ±1 m ke setapak kini menjadi halaman tanah, tidak lagi jalur rumput tanggung.

Aturan (otomatis saat bake, berlaku untuk semua area & bangunan baru, angka di `SEAL`):
- Sisi bangunan yang berjarak 0,15–2 m ke paving/aspal/batu/setapak/tanah atau bangunan lain diisi material tetangganya (aspal → paving trotoar, antar-rumah → gang paving); pojok di antara dua sisi yang diisi ikut terisi.
- Pintu rumah disambung jalan setapak selebar anak tangga ke permukaan keras terdekat sejauh ≤ 4 m, tidak menembus rumah lain.
- Halaman lebih dari 2 m, taman, dan seberang air dibiarkan hijau.
