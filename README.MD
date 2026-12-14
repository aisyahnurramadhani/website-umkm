# Aisyah Cake — Website UMKM Kue Tradisional Pemalang
Proyek akhir (UAS) Pemrograman Web 1. Website frontend statis untuk UMKM Aisyah Cake yang menjual kue khas Pemalang: apem, kamir, dongkal, dan ogel-ogel.

- Repository: https://github.com/aisyahnurramadhani/website-umkm/commit/63cb771ea80a795c017180278dd7449fccc8c285
- Live URL (GitHub Pages): https://aisyahnurramadhani.github.io/website-umkm/
- commit hash : 63cb771

## Target Pengguna dan Tujuan
Pelanggan yang ingin melihat varian kue, membandingkan harga, memeriksa ketersediaan, menyimpan kue favorit, dan menghubungi penjual.

## Daftar Halaman
- **Beranda** (`index.html`): hero, produk unggulan, dan kontak singkat.
- **Tentang Kami** (`tentang.html`): cerita dan nilai usaha.
- **Produk** (`produk.html`): katalog, pencarian, pengurutan, filter kategori, favorit, dan tabel ringkasan harga.
- **Galeri** (`galeri.html`): foto dan audio produk.
- **Kontak** (`kontak.html`): tabel jam layanan dan form kontak.

## Ringkasan Fitur
- Katalog dibaca dari `data/products.json` memakai `fetch` dan `async/await`, dengan state loading, success, empty, dan error.
- Pencarian, pengurutan (harga atau nama), filter kategori, dan kategori Favorit.
- Favorit disimpan di localStorage dalam format JSON. Data yang rusak atau tidak valid diabaikan.
- Data pribadi dari form tidak disimpan di localStorage.
- Tabel aksesibel dengan `<caption>` dan `<th scope>`: ringkasan harga per kategori (dihitung dari JSON) dan jam layanan.
- Bootstrap 5 untuk grid dan komponen form, dipadukan dengan CSS kustom.
- Validasi form dilakukan per field saat pengguna berpindah field, dengan pesan error aksesibel dan fokus ke field yang tidak valid.
- Form kontak hanya simulasi: preview tidak dikirim ke server.

## Riwayat Pengembangan (Fondasi P01–P13)
- P01 — `9766c1b`: landing page awal UMKM
- P02 — `d610a55`: informasi jam dan lokasi UMKM
- P03 — `99e3962`: HTML semantik dan navigasi
- P03 — `146e00d`: media, tabel, dan katalog
- P04 — `16a3bdf`: form preferensi kontak dan validasi
- P05 — `c7bcce8`: CSS dan design token
- P06 — `46e43c9`: layout Grid dan Flexbox
- P07 — `c418f2d`: audit responsivitas
- P08–P09 — `db59184`: JavaScript fundamental
- P10 — `35d27a0`: function, loop, array method, dan debugging
- P11 — `12bf675`: DOM, events, dan rendering
- P12 — `dae00b8`: validasi dan localStorage
- P13 — `cc7e595`: Async JavaScript, Fetch API, dan JSON

## Pengembangan P14–P15
1. Gambar produk ditampilkan di kartu katalog (`js/catalog-api.js`).
2. localStorage tidak lagi menyimpan data pribadi form (`js/form.js`).
3. Pencarian, pengurutan harga/nama, dan tombol favorit (`produk.html`, `js/catalog-api.js`).
4. Kategori Favorit berisi kue yang sudah ditandai (`produk.html`, `js/catalog-api.js`).
5. Bootstrap 5 untuk grid dan form (`produk.html`, `css/style.css`).
6. Tabel ringkasan harga dari JSON dan tabel jam layanan (`produk.html`, `kontak.html`, `js/catalog-api.js`).
7. Validasi form saat pengguna berpindah field (`js/form.js`).
8. README lengkap (`README.md`).

## Ringkasan Pengujian
Pengujian dilakukan pada 13 Desember 2026 di Chromium memakai server lokal, ditambah pengecekan manual di browser.
**Navigasi**
- Semua tautan internal di lima halaman terbuka tanpa 404.
- Menu hamburger pada lebar 360 px terbuka lewat tombol dan tertutup dengan tombol Esc.
- Setiap halaman memiliki satu `<h1>`, dan semua gambar memiliki atribut `alt`.
**Katalog (cari, urut, filter, favorit)**
- Katalog memuat 8 produk tersedia dan 0 gambar rusak.
- Filter kategori: Apem 2, Kamir 4, Dongkal 2, Ogel Ogel 0.
- Pencarian "matcha" menampilkan 1 produk. Kata kunci yang tidak ada menampilkan empty state.
- Pengurutan harga terendah, harga tertinggi, dan nama (A–Z) menghasilkan urutan yang benar.
- Tombol favorit bisa dioperasikan dengan keyboard (Enter) dan fokus tetap berada di tombol setelah daftar dirender ulang.
- Kategori Favorit menampilkan kue yang ditandai, dan pesan kosong tampil jika belum ada favorit.
**Penyimpanan lokal**
- Favorit tersimpan sebagai JSON (contoh `["PRD001","PRD005"]`) dan dipulihkan setelah halaman dimuat ulang.
- Data rusak (`{x`, `{"a":1}`, `[1,2]`) tidak menyebabkan error: favorit dibaca sebagai kosong.
- Kunci yang tersimpan hanya `favoritAisyahCake`. Data pribadi form tidak masuk localStorage setelah submit.
**Fetch dan state asynchronous**
- State loading ("Memuat data produk...") tampil selama data diambil.
- Respons HTTP 404, koneksi terputus, dan JSON yang bukan array ditangani dengan pesan error pada katalog.
- Data kosong ditangani dengan empty state.
**Form kontak**
- Pesan error muncul saat pengguna meninggalkan field yang kosong atau salah (nama, email, nomor WhatsApp), dan hilang setelah diperbaiki.
- Saat submit dengan data belum lengkap, fokus pindah ke field pertama yang tidak valid.
- Data yang valid menampilkan preview keberhasilan.
- Semua input memiliki label.
**Responsif dan keyboard**
- Tidak ada scroll horizontal pada lebar 360 px (HP), 820 px (tablet), dan 1280 px (desktop) di kelima halaman.
- Urutan Tab logis: skip link, logo, menu, kolom cari, urutan, tombol filter.
**Console dan Network**
- Tidak ada error di Console pada kelima halaman.
- Tidak ada respons HTTP 4xx atau 5xx untuk berkas lokal (HTML, CSS, JS, JSON, gambar).
## Keterbatasan
- Frontend statis, tanpa backend, database, atau pembayaran.
- Form kontak hanya simulasi. Pemesanan dilakukan lewat WhatsApp.
- Favorit hanya tersimpan di browser yang sama.
- Bootstrap dimuat dari CDN sehingga membutuhkan koneksi internet.

## Sumber Aset dan Inspirasi
- Struktur dan contoh kode: materi perkuliahan matkul Pemweb 1.
- Framework: Bootstrap 5.3.3 (CDN jsDelivr).
- Foto dan audio:
* `apem.jpg` website Metro Pekalongan
* `apemmatcha.jpeg` generate by gemini ai
* `apemnanas.jpeg` generate by gemini ai
* `apemori.jpeg` generate by gemini ai
* `dongkal.jpeg` website IDN Times
* `dongkalori.jpeg` generate by gemini ai
* `dongkalpandan.jpeg` generate by gemini ai
* `kamirkhunafa.jpeg` generate by gemini ai
* `kamirmatcha.jpeg` generate by gemini ai
* `kamirnanas.jpeg` generate by gemini ai
* `kamirori.jpeg` generate by gemini ai
* `kamirpmlg.jpg` website IDN Times
* `kue-tradisional.png` generate by gemini ai
* `ogel.jpg` website Dinas Pariwisata Provinsi Jawa Tengah
* `proses.jpg` website Metro Pekalongan
* `aiscake.mp3` generate by chatgpt ai