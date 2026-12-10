# Analisa Saham Harian

Analisa teknikal otomatis untuk saham Bursa Efek Indonesia. Setiap hari bursa, GitHub Actions mengambil data harga dari Yahoo Finance, menghitung indikator, lalu menyimpan laporan dan grafik ke repo ini.

**Dashboard:** https://ariblackheart-cyber.github.io/analisa-saham/ (login dengan akun Supabase). Berisi grafik, nilai tiap aspek, portofolio, simulasi average down, dan form catat transaksi.

## Ringkasan terbaru

<!-- RINGKASAN:START -->
| Saham | Tanggal | Close | Perubahan | Tren | Volume | Stoch | Momentum | Candle | Total | Keputusan | Fundamental |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [ASII](reports/ASII/latest.md) | 2026-12-10 | 5.675 | +1.79% | 10.0 | 5.4 | 4.2 | 4.5 | 8.3 | **6.6** | 🟡 PANTAU | 8.5 Kuat |
| [BRIS](reports/BRIS/latest.md) | 2026-12-10 | 1.150 | +4.07% | 2.0 | 4.9 | 8.0 | 3.0 | 5.7 | **4.5** | ⚪ TUNGGU | 8.9 Kuat |
| [PWON](reports/PWON/latest.md) | 2026-12-10 | 302 | -1.31% | 5.0 | 2.7 | 4.2 | 4.5 | 4.4 | **4.2** | ⚪ TUNGGU | 7.0 Kuat |
| [BBRI](reports/BBRI/latest.md) | 2026-12-10 | 3.010 | +0.33% | 2.0 | 5.1 | 5.0 | 3.0 | 5.2 | **3.9** | 🔴 HINDARI | 9.0 Kuat |
<!-- RINGKASAN:END -->

## Rekomendasi teknikal

<!-- REKOMENDASI:START -->
10 nilai teknikal tertinggi dari 81 saham likuid yang dipindai (2026-12-10). Hasil aturan mekanis, bukan rekomendasi investasi.

| # | Saham | Close | Perubahan | Total | Keputusan | Tren | Volume | Stoch | Momentum | Candle |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | **HMSP** | 705 | +0.71% | **7.9** | 🟢 BELI | 10.0 | 8.2 | 5.0 | 9.5 | 5.5 |
| 2 | **INDF** | 7.600 | +2.01% | **7.7** | 🟢 BELI | 10.0 | 6.9 | 5.0 | 9.5 | 6.3 |
| 3 | **UNTR** | 25.575 | +1.59% | **7.5** | 🟢 BELI | 10.0 | 5.9 | 5.0 | 9.5 | 6.3 |
| 4 | **BBCA** | 6.025 | +2.55% | **7.4** | 🟢 BELI | 10.0 | 5.8 | 3.5 | 7.5 | 10.0 |
| 5 | **MYOR** | 1.530 | +2.68% | **7.3** | 🟢 BELI | 10.0 | 6.5 | 6.5 | 6.5 | 6.3 |
| 6 | **ITMG** | 25.000 | +0.81% | **7.2** | 🟢 BELI | 7.0 | 5.2 | 8.0 | 9.5 | 6.1 |
| 7 | **JSMR** | 2.750 | +3.77% | **7.2** | 🟢 BELI | 8.0 | 6.8 | 3.5 | 9.5 | 8.2 |
| 8 | **ICBP** | 7.275 | +1.04% | **7.0** | 🟢 BELI | 10.0 | 7.5 | 5.0 | 4.5 | 7.6 |
| 9 | **MAPA** | 620 | +2.48% | **7.0** | 🟢 BELI | 7.0 | 4.8 | 9.5 | 6.5 | 7.4 |
| 10 | **TLKM** | 2.110 | +0.96% | **7.0** | 🟢 BELI | 7.0 | 5.9 | 7.2 | 7.5 | 7.6 |

### Setup day trade

Saham likuid yang cocok dengan aturan setup harian, diurutkan dari nilai transaksi terbesar. Calon watchlist untuk dipantau besok, bukan sinyal beli.

| Saham | Close | Perubahan | Setup | Transaksi/hari | MA20 | RSI |
|---|---|---|---|---|---|---|
| **TLKM** | 2.110 | +0.96% | Kembali di atas MA20 | Rp 335.6 M | 2.097 | 51.2 |
| **ASII** | 5.675 | +1.79% | Kembali di atas MA20 | Rp 243.7 M | 5.606 | 57.8 |
| **AMMN** | 3.770 | +1.62% | Breakout 20 hari, Bull flag | Rp 156.0 M | 3.480 | 56.2 |
| **TINS** | 3.200 | +1.27% | Kembali di atas MA20 | Rp 136.9 M | 3.187 | 45.0 |
| **MDKA** | 1.990 | -0.25% | Bull flag | Rp 82.7 M | 1.930 | 48.2 |
| **MBMA** | 390 | +1.04% | Bull flag | Rp 73.2 M | 361 | 57.1 |
| **MEDC** | 1.240 | +0.81% | Bull flag | Rp 62.6 M | 1.221 | 48.3 |
| **RAJA** | 466 | +5.43% | Kembali di atas MA20 | Rp 61.5 M | 461 | 49.2 |
| **UNTR** | 25.575 | +1.59% | Breakout 20 hari | Rp 61.0 M | 24.351 | 61.3 |
| **INDF** | 7.600 | +2.01% | Breakout 20 hari | Rp 54.5 M | 7.242 | 68.2 |
| **PTBA** | 3.080 | +1.32% | Kembali di atas MA20 | Rp 51.9 M | 3.062 | 50.7 |
| **INCO** | 3.620 | +2.84% | Bull flag, Kembali di atas MA20 | Rp 49.1 M | 3.540 | 50.5 |
| **EXCL** | 1.890 | +0.80% | Breakout 20 hari, Bull flag | Rp 45.3 M | 1.742 | 60.8 |
| **ARCI** | 890 | +0.56% | Bull flag | Rp 34.6 M | 856 | 48.5 |
| **UNVR** | 1.605 | +1.58% | Kembali di atas MA20 | Rp 32.1 M | 1.598 | 53.3 |
| **CTRA** | 458 | +1.78% | Pantulan oversold | Rp 23.6 M | 483 | 34.1 |
| **MTEL** | 244 | +0.83% | Oversold (RSI < 30), Pantulan oversold | Rp 16.5 M | 272 | 27.0 |
| **MAPA** | 620 | +2.48% | Kembali di atas MA20 | Rp 11.9 M | 620 | 52.1 |
| **AVIA** | 334 | +0.00% | Bull flag | Rp 10.3 M | 326 | 57.4 |
| **MYOR** | 1.530 | +2.68% | Kembali di atas MA20 | Rp 9.6 M | 1.508 | 57.2 |
| **HMSP** | 705 | +0.71% | Breakout 20 hari | Rp 7.8 M | 651 | 67.3 |
| **ARTO** | 530 | +1.92% | Bull flag | Rp 7.7 M | 543 | 43.6 |
| **TKIM** | 5.075 | -3.33% | Oversold (RSI < 30) | Rp 7.3 M | 5.619 | 28.0 |
| **BSDE** | 402 | +0.50% | Oversold (RSI < 30), Pantulan oversold | Rp 7.1 M | 451 | 25.1 |
| **ELSA** | 615 | +2.50% | Kembali di atas MA20 | Rp 7.0 M | 610 | 51.2 |
| **AUTO** | 2.850 | +1.79% | Pantulan oversold | Rp 5.8 M | 2.996 | 34.1 |
| **MAPI** | 985 | -2.48% | Oversold (RSI < 30) | Rp 5.5 M | 1.062 | 26.1 |
| **HEAL** | 498 | +11.16% | Kembali di atas MA20 | Rp 5.4 M | 482 | 53.7 |
<!-- REKOMENDASI:END -->

Setiap hari bursa, semua saham di `universe.txt` (±85 saham likuid) dinilai dengan aturan yang sama. Saham dengan rata-rata transaksi di bawah Rp 5 miliar/hari dilewati. Daftar lengkap dan alasannya ada di tab **Rekomendasi** di dashboard. Ubah daftar saham di `universe.txt` dan batas likuiditas di `screener.py`.

Pemindai juga menandai **setup day trade harian** (`setup_harian.py`), dari harga penutupan: breakout 20 hari (close di atas semua close 20 sesi sebelumnya), bull flag (naik lebih dari 10% dalam 10 sesi lalu 5 close terakhir dalam rentang 5%), kembali di atas MA20, oversold (RSI 14 di bawah 30), dan pantulan oversold (RSI kemarin di bawah 30 lalu close naik). Hasilnya tampil di bagian **Setup day trade** di atas dan di tab **Rekomendasi** (centang "Hanya yang punya setup day trade"). Untuk menyimpannya ke Supabase, jalankan `supabase/006_setup_dan_emas.sql` sekali. Ini daftar chart yang cocok dengan aturan, bukan sinyal beli.

## Emas

Tab **Emas** di dashboard menganalisa harga emas setiap hari bursa (`emas.py`). Harga emas dunia (COMEX, USD per troy ounce) dikonversi ke **rupiah per gram** dengan kurs USD/IDR, lalu dinilai dengan aturan yang sama seperti saham: tren, volume, stochastic, momentum, candle, ditambah support/resistance, batas rugi, dan target. Laporannya ada di `reports/EMAS/latest.md`. Ini harga spot hasil konversi, bukan harga jual atau buyback Antam. Untuk menyimpannya ke Supabase, jalankan `supabase/006_setup_dan_emas.sql` sekali.

## Data asing

Data beli/jual asing tidak tersedia di Yahoo Finance, dan situs BEI menolak akses otomatis dari server. Fitur ini **disembunyikan** di dashboard (cek foreign flow langsung di Stockbit); aktifkan dengan mengubah `FITUR_ASING = true` di `docs/index.html`. Jika diaktifkan, datanya diunggah manual: unduh file **Ringkasan Saham** harian dari idx.co.id, lalu unggah di dashboard (tab **Catat**, beberapa file sekaligus boleh). Tab **Rekomendasi** lalu menampilkan net beli asing 1 hari, 1 minggu, dan 1 bulan, bisa diurutkan berdasarkan asing, dan bisa disaring ke saham yang diakumulasi asing (net beli dan net beli di minimal 60% hari).

## Berita

Setiap 3 jam, workflow **Berita** mengambil berita dari feed RSS di `feeds.txt` (Antara Ekonomi Bursa, detikFinance, Liputan6 Bisnis, Republika Ekonomi) dan menyimpannya 30 hari. Di dashboard, berita bisa dicari dengan kata kunci; kode saham yang dipantau otomatis jadi kata kunci, dan kata kunci lain (misalnya nikel atau suku bunga) bisa ditambahkan di tab **Catat**. Halaman detail saham menampilkan berita yang menyebut kode saham itu.

## Portofolio saya

<!-- PORTOFOLIO:START -->
_Portofolio tidak ditampilkan di repo. Lihat di dashboard (perlu login)._
<!-- PORTOFOLIO:END -->

## Isi laporan

Setiap laporan (`reports/<KODE>/latest.md`) berisi:

1. **Candlestick**: warna, proporsi badan dan sumbu, serta pola doji, marubozu, hammer, hanging man, shooting star, inverted hammer, spinning top, engulfing, piercing line, dark cloud cover, harami, morning star dan evening star.
2. **Volume**: volume hari ini dibanding rata-rata 20 hari, dan porsi volume candle hijau vs merah selama 5 hari.
3. **Stochastic (14,3,3) dan Stoch RSI (14,14,3,3)**: zona overbought/oversold dan persilangan K–D.
4. **Tren**: posisi harga terhadap MA5, MA20, MA100, kemiringan MA20, dan persilangan MA5–MA20.
5. **Bollinger Bands (20,2)**: posisi harga di dalam pita dan deteksi squeeze.
6. **MACD (12,26,9) dan RSI (14)**.
7. **Support & resistance** 20 hari.
8. **Fundamental**: PER, PBV, ROE, DER, margin laba, pertumbuhan pendapatan dan laba (YoY), serta laba rugi 5 kuartal terakhir.

Tabel ringkasan di atas diurutkan dari nilai teknikal tertinggi.

## Cara penilaian

Setiap aspek teknikal dinilai **0–10**. Nilai dimulai dari 5 (netral), lalu ditambah atau dikurangi poin sesuai kondisi. Semua rincian poinnya ditampilkan di bagian akhir setiap laporan.

| Aspek | Bobot | Yang dinilai |
|---|---|---|
| Tren | 25% | Posisi harga terhadap MA5/MA20/MA100, arah MA20 |
| Volume | 20% | Volume vs rata-rata 20 hari searah kenaikan/penurunan harga, volume hijau vs merah 5 hari |
| Stochastic | 20% | Stochastic dan Stoch RSI: posisi dan persilangan K–D, zona oversold/overbought |
| Momentum | 20% | MACD vs sinyal, MACD vs nol, arah histogram, zona RSI |
| Candle | 15% | Warna dan ukuran badan, panjang sumbu, pola candle |

**Keputusan teknikal** diambil dari nilai total:

| Keputusan | Aturan |
|---|---|
| 🟢 BELI | Total ≥ 7 dan Tren ≥ 5 |
| 🟡 PANTAU | Total 5,5–7 (atau ≥ 7 tetapi tren masih turun) |
| ⚪ TUNGGU | Total 4–5,5 |
| 🔴 HINDARI | Total < 4 |

Laporan juga menampilkan level harga otomatis: support, resistance, batas rugi (di bawah support atau −5%), target, dan rasio untung:rugi.

**Nilai fundamental** (0–10) dihitung terpisah dan tidak memengaruhi keputusan teknikal. Fundamental menilai kualitas perusahaan untuk jangka panjang, sedangkan teknikal menilai waktu masuk dan keluar dalam jangka pendek.

Pengaturan indikator disamakan dengan default Stockbit, jadi angkanya bisa dibandingkan langsung dengan aplikasi. Selisih kecil tetap mungkin karena sumber data berbeda.

## Catat jual beli dan average down

Catat setiap transaksi di `transaksi.csv` (1 lot = 100 lembar):

```csv
tanggal,kode,aksi,lot,harga
2026-10-01,RAJA,beli,10,520
2026-10-15,RAJA,beli,10,480
2026-10-20,RAJA,jual,5,500
```

Saham yang sedang dipegang otomatis ikut dianalisa. Untuk setiap posisi, laporan menampilkan:

- Lot, harga rata-rata, modal, nilai pasar, serta untung/rugi kotor dan bersih setelah fee jual.
- Berapa persen harga perlu naik untuk kembali impas.
- **Tabel simulasi average down**: beli lagi 50%, 100%, atau 200% dari lot yang dipegang, di harga sekarang, di support, atau di batas rugi. Hasilnya adalah rata-rata baru, dana yang dibutuhkan, dan kenaikan yang diperlukan untuk impas.
- Jumlah lot yang perlu dibeli supaya rata-rata turun ke titik tengah.
- Peringatan jika keputusan teknikal hari itu TUNGGU atau HINDARI, karena average down saat tren turun menambah risiko.
- Riwayat transaksi dan untung/rugi yang sudah terealisasi.

Fee default: beli 0,15%, jual 0,25%. Ubah di `portofolio.py` sesuai sekuritas kamu.

> ⚠️ Tanpa Supabase, posisi dari `transaksi.csv` ditulis ke README dan laporan. Jika repo public, jangan isi `transaksi.csv`, dan gunakan Supabase saja. Dengan Supabase, posisi dan transaksi **tidak pernah ditulis ke repo**, sehingga repo aman dibuat public.

## Database Supabase (opsional)

Semua data bisa disimpan di satu database Supabase. Semua tabel memakai awalan `saham_`, sehingga bisa berbagi project dengan aplikasi lain. Program tetap berjalan tanpa Supabase, karena saat itu ia memakai `saham.txt` dan `transaksi.csv`.

| Tabel / view | Isi |
|---|---|
| `saham_watchlist` | Daftar saham yang dianalisa (kolom `aktif` untuk menonaktifkan tanpa menghapus) |
| `saham_transaksi` | Catatan jual beli. Isi lewat Table Editor Supabase, bisa dari HP |
| `saham_harga_harian` | Harga OHLCV harian |
| `saham_analisa_harian` | Nilai tiap aspek, keputusan, indikator, level harga, dan rincian poin, per saham per hari |
| `saham_fundamental` | PER, PBV, ROE, DER, pertumbuhan, nilai fundamental, laba rugi per kuartal |
| `saham_analisa_terbaru` (view) | Analisa terakhir tiap saham |
| `saham_screener` | Hasil pemindaian harian untuk tab Rekomendasi |
| `saham_asing` | Foreign buy/sell harian dari file Ringkasan Saham BEI (diunggah lewat dashboard) |
| `saham_berita`, `saham_kata_kunci` | Berita dari feed RSS dan kata kunci pencarian |
| `saham_posisi` (view) | Lot, harga rata-rata, modal, untung/rugi, dan keputusan hari ini untuk saham yang dipegang |

**Cara memasang:**

1. Buat project di [supabase.com](https://supabase.com) (paket gratis cukup).
2. Buka **SQL Editor**, tempel isi `supabase/schema.sql`, lalu klik **Run**.
3. Buka **Project Settings → API Keys**, lalu salin **Secret key** (diawali `sb_secret_`). Jangan gunakan *publishable key*. Project URL ada di **Project Settings → Data API**.
4. Di GitHub, buka **Settings → Secrets and variables → Actions → New repository secret**, lalu tambahkan:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_KEY` (isi dengan Secret key)
5. Untuk dashboard: jalankan `supabase/002_akses_dashboard.sql` lalu `supabase/003_screener.sql` `supabase/004_asing.sql`, dan `supabase/005_berita.sql` di SQL Editor, lalu daftarkan akunmu:
   (ganti `EMAIL_KAMU` di baris terakhir file dengan email akun Supabase kamu).
6. (Opsional) Salin data lama: `python db.py impor-watchlist` dan `python db.py impor-transaksi`.

Setelah terpasang, watchlist dan transaksi dibaca dari Supabase. Laporan Markdown dan grafik tetap disimpan di repo.

> 🔒 **Secret key** punya akses penuh ke database. Simpan hanya di GitHub Secrets, jangan ditulis di file mana pun. Semua tabel memakai Row Level Security tanpa akses publik, jadi isi database tidak bisa dibaca orang lain. Dalam mode Supabase, posisi, transaksi, dan untung/rugi tidak ditulis ke README maupun laporan.

## Cara pakai

**Menambah saham:** edit `saham.txt`, tulis satu kode per baris (tanpa `.JK`).

**Menjalankan manual di GitHub:** tab **Actions** → **Analisa harian** → **Run workflow**. Kolom kode boleh diisi, misalnya `RAJA BBCA`.

**Menjalankan di komputer sendiri:**

```bash
pip install -r requirements.txt
python analisa.py            # semua saham di saham.txt
python analisa.py RAJA BBCA  # saham tertentu
python analisa.py RAJA --csv data/RAJA.csv   # dari file CSV (Date,Open,High,Low,Close,Volume)
```

## Struktur

```
analisa.py      program utama: ambil data, analisa, tulis laporan dan grafik
indikator.py    rumus MA, Bollinger, MACD, RSI, Stochastic, Stoch RSI
candle.py       deteksi pola candlestick
skor.py         penilaian 0–10 dan keputusan
portofolio.py   harga rata-rata, untung/rugi, simulasi average down
transaksi.csv   catatan jual beli kamu
fundamental.py  data laporan keuangan dan nilai fundamental
saham.txt       daftar saham (jika tidak memakai Supabase)
db.py           penghubung ke Supabase
screener.py     pemindai harian untuk tab Rekomendasi
setup_harian.py aturan setup day trade harian (dipakai screener.py)
universe.txt    daftar saham yang dipindai
emas.py         analisa harian emas (Rp/gram) untuk tab Emas
berita.py       pengambil berita dari feed RSS
feeds.txt       daftar feed berita
supabase/       skema database dan aturan akses dashboard
docs/           dashboard web (GitHub Pages)
reports/        laporan harian per saham
charts/         grafik harian per saham
```

## Catatan

- Data Yahoo Finance gratis tetapi tidak resmi, dan bisa terlambat atau sesekali kosong.
- Jadwal otomatis berjalan Senin–Jumat pukul 17:15 WIB. Pada hari libur bursa, laporan hari sebelumnya akan ditimpa dengan isi yang sama.
- Data fundamental Yahoo Finance untuk saham kecil sering tidak lengkap. Bagian yang kosong tidak ikut dinilai.
- Keputusan BELI/PANTAU/TUNGGU/HINDARI berasal dari aturan mekanis di `skor.py`, bukan saran dari analis. Aturan ini tidak mengetahui berita, aksi korporasi, atau kondisi pasar. Ubah bobot dan batasnya sesuai gaya trading kamu, dan selalu gunakan batas rugi.
