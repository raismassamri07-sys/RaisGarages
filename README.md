

**Live Demo:** _(isi link GitHub Pages setelah deploy)_
**Repository:** _()

---

## 1. Business Overview

### Nama Bisnis & Deskripsi
**RaisGarage** adalah toko online sparepart motor yang berlokasi di Bandung, melayani pembelian sparepart untuk motor bebek, matic, dan sport dari berbagai merek. RaisGarage awalnya adalah bengkel fisik yang memperluas jangkauan penjualan melalui website agar pelanggan bisa memesan sparepart tanpa harus datang langsung ke toko.

### Value Proposition
- **Sparepart terpercaya** — hanya menjual part yang sudah teruji kualitasnya di bengkel sendiri.
- **Harga transparan** — harga tercantum jelas per item, tanpa nego berlapis seperti di marketplace umum.
- **Pengiriman cepat** — estimasi kirim di bawah 24 jam untuk area Bandung.
- **Kategori jelas** — pelanggan awam sekalipun bisa cepat menemukan part yang mereka butuhkan (Mesin, Kelistrikan, Ban & Velg, Oli & Filter).

### Target Market & Segmentasi Pelanggan
| Segmen | Karakteristik |
|---|---|
| Pemilik motor harian | Butuh part rutin (oli, kampas rem) dengan harga terjangkau |
| Montir bengkel kecil | Membeli dalam jumlah lebih banyak, butuh kepastian ketersediaan stok |
| Komunitas motor matic | Fokus pada part CVT (v-belt) dan aksesori kelistrikan |

Segmentasi utama: pria & wanita usia 18–45 tahun, pengguna motor harian di wilayah Bandung dan sekitarnya, aktif mencari solusi belanja online yang lebih cepat daripada datang ke toko fisik.

### Analisis Pasar Singkat & Kompetitor
Pasar sparepart motor online di Indonesia didominasi oleh marketplace besar (Tokopedia, Shopee) dan beberapa toko resmi bengkel (AHASS, Yamaha). Kompetitor langsung adalah toko-toko sparepart independen di marketplace yang menjual part serupa dengan harga bersaing tetapi minim kepastian kualitas dan garansi. RaisGarage membedakan diri lewat kurasi produk yang lebih personal (dari pengalaman bengkel langsung) serta pengalaman belanja yang lebih sederhana dan terfokus dibanding marketplace umum yang penuh iklan dan produk tidak relevan.

### Strategi Manajemen Produk & Katalog
Katalog dibagi menjadi 4 kategori utama agar mudah dinavigasi: **Mesin, Kelistrikan, Ban & Velg, Oli & Filter**. Setiap produk memiliki kode SKU internal (contoh: `RG-MSN-001`) untuk memudahkan pelacakan stok. Deskripsi produk ditulis singkat namun informatif, menonjolkan manfaat praktis (mis. "menjaga performa CVT tetap halus") alih-alih hanya spesifikasi teknis.

### Model Bisnis & Revenue Stream
- **Penjualan langsung (B2C)** — margin dari selisih harga beli grosir dan harga jual eceran di website.
- **Ongkos kirim** — dikenakan flat rate untuk menutup biaya logistik pengiriman lokal.
- **Potensi ke depan**: layanan instalasi/pemasangan part di bengkel mitra, dan paket bundling (mis. paket servis rutin: oli + filter + kampas rem).

### Strategi Harga, Promosi, dan Diskon
- Harga ditetapkan sedikit di bawah rata-rata marketplace untuk kategori part yang sama, sebagai insentif belanja langsung di website.
- Promosi direncanakan lewat bundling paket servis dan diskon musiman (mis. menjelang musim mudik/lebaran saat kebutuhan servis motor meningkat).
- Program pelanggan setia (member) menjadi rencana pengembangan lanjutan untuk retensi.

### Proses Checkout & Simulasi Payment Gateway
Alur checkout: **Keranjang → Isi Data Pengiriman → Pilih Metode Pembayaran → Konfirmasi**. Metode pembayaran yang disediakan pada prototype ini bersifat **simulasi** (tidak terhubung ke payment gateway sungguhan), merepresentasikan integrasi yang di production akan menggunakan **Midtrans**:
- Midtrans (Virtual Account / QRIS) — direncanakan sebagai metode utama karena mendukung banyak channel pembayaran sekaligus dalam satu integrasi.
- Transfer bank manual — sebagai alternatif bagi pelanggan yang belum familiar dengan pembayaran digital.
- COD (Bayar di Tempat) — untuk membangun kepercayaan pelanggan baru di area Bandung.

Validasi form dilakukan di sisi client (nama, nomor telepon, alamat) sebelum pesanan dianggap selesai, guna mengurangi kesalahan data pengiriman.

### Rencana SEO, Keamanan, dan Pemeliharaan
- **SEO**: penggunaan `<title>` dan `meta description` unik di tiap halaman, struktur heading yang jelas (H1 di hero, H2 per section), serta URL yang deskriptif (`katalog.html`, `checkout.html`).
- **Keamanan**: di production, seluruh transaksi wajib melalui HTTPS, data pembayaran tidak boleh disimpan di client-side, dan integrasi payment gateway harus menggunakan token/API key sisi server, bukan di JavaScript client.
- **Pemeliharaan**: struktur file dipisah rapi (`index.html`, `katalog.html`, `keranjang.html`, `checkout.html`, `style.css`, `script.js`) agar mudah di-update; data produk saat ini berada dalam satu array di `script.js` sehingga di production sebaiknya dipindahkan ke database/CMS agar admin bisa mengelola stok tanpa mengedit kode.

### Rencana Penggunaan Data Analytics untuk Pengambilan Keputusan
Website ini menyertakan integrasi **Google Analytics (dummy/simulasi)** melalui fungsi `trackEvent()` di `script.js`. Event yang dipantau:

| Event | Kapan Terpicu | Kegunaan Bisnis |
|---|---|---|
| `page_view` | Setiap halaman dimuat | Melihat halaman mana yang paling sering dikunjungi |
| `view_item` | Pelanggan membuka detail produk | Mengetahui produk yang paling menarik minat |
| `view_search_results` | Pelanggan mencari/filter katalog | Mengetahui kata kunci & kategori yang paling dicari (indikasi permintaan pasar) |
| `add_to_cart` | Produk ditambahkan ke keranjang | Mengukur **conversion funnel** dari lihat produk → niat beli |
| `remove_from_cart` | Produk dihapus dari keranjang | Indikasi keraguan pelanggan, bisa jadi sinyal harga/kejelasan info kurang |
| `begin_checkout` | Pelanggan masuk ke halaman checkout | Mengukur **bounce rate** antara keranjang dan checkout |
| `purchase` | Pesanan berhasil dikonfirmasi | Mengukur **conversion rate** akhir dan metode pembayaran favorit |

Metrik utama yang akan dipantau secara berkala: **bounce rate** (halaman mana yang ditinggalkan tanpa aksi), **conversion rate** (rasio pengunjung yang menyelesaikan pembelian), dan **produk terlaris** (berdasarkan frekuensi `add_to_cart` dan `purchase`). Data ini digunakan untuk keputusan bisnis seperti: produk mana yang perlu di-restock lebih banyak, kategori mana yang perlu ditambah variannya, dan halaman mana yang perlu diperbaiki UX-nya karena tingkat drop-off tinggi.

---

## 2. Fitur Teknis

- **Responsive design** — dioptimalkan untuk mobile, tablet, dan desktop menggunakan CSS Grid, Flexbox, dan media query.
- **Struktur halaman**: `index.html` (Home + Kategori + Produk Unggulan), `katalog.html` (katalog lengkap 8 produk dengan filter & search), modal detail produk, `keranjang.html` (cart),