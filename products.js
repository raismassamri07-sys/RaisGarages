// RaisGarage — data produk
// Setiap produk punya "kode part" ala katalog bengkel resmi.
const PRODUCTS = [
  {
    id: "p1",
    kode: "RG-014",
    nama: "Kampas Rem Cakram Depan",
    kategori: "rem",
    harga: 45000,
    stok: 24,
    gambar: "images/fit-ganti-kampas-rem.jpg",
    deskripsi:
      "Kampas rem cakram depan untuk motor matic & bebek. Material semi-metallic, gigitan pakem, minim decit, tahan panas tinggi saat pengereman berulang.",
    spesifikasi: ["Tipe: Disc brake pad", "Material: Semi-metallic", "Cocok: Motor matic & bebek 110-160cc"]
  },
  {
    id: "p2",
    kode: "RG-021",
    nama: "Kampas Rem Tromol Belakang",
    kategori: "rem",
    harga: 35000,
    stok: 30,
    gambar: "images/kampas.jpg",
    deskripsi:
      "Kampas rem tromol (drum brake) belakang, daya cengkeram stabil dan awet untuk pemakaian harian maupun perjalanan jauh.",
    spesifikasi: ["Tipe: Drum brake shoe", "Material: Non-asbestos", "Cocok: Motor bebek & matic"]
  },
  {
    id: "p3",
    kode: "RG-032",
    nama: "Oli Mesin & Gardan SPX2",
    kategori: "oli",
    harga: 65000,
    stok: 40,
    gambar: "images/oli.jpg",
    deskripsi:
      "Paket oli mesin matic SPX2 0.8 Liter SAE 10W-30 API SL plus oli gardan 120ml dalam satu paket resmi. Original, ada QR code cek keaslian.",
    spesifikasi: ["Volume: 0.8L + 120ml gardan", "SAE: 10W-30 API SL", "100% Original"]
  },
  {
    id: "p4",
    kode: "RG-033",
    nama: "Oli Gardan Transmisi Honda",
    kategori: "oli",
    harga: 25000,
    stok: 50,
    gambar: "images/Oli-Gear-Honda.jpg",
    deskripsi:
      "Oli gardan (final gear) fully synthetic SAE 10W-30 API SL, menjaga transmisi CVT tetap halus dan mengurangi keausan gear.",
    spesifikasi: ["Volume: 120 ml", "Fully synthetic", "SAE 10W-30 API SL"]
  },
  {
    id: "p5",
    kode: "RG-041",
    nama: "V-Belt CVT Genuine",
    kategori: "transmisi",
    harga: 115000,
    stok: 18,
    gambar: "images/v_belt.jpg",
    deskripsi:
      "V-belt untuk sistem CVT motor matic, konstruksi cord tahan slip dan panas, menjaga akselerasi tetap responsif.",
    spesifikasi: ["Tipe: CVT drive belt", "Konstruksi: Cord tahan panas", "Part resmi bergaransi"]
  },
  {
    id: "p6",
    kode: "RG-052",
    nama: "Coolant Radiator Pre-Mix",
    kategori: "mesin",
    harga: 45000,
    stok: 35,
    gambar: "images/air_coolant.jpg",
    deskripsi:
      "Cairan pendingin radiator pre-mix, siap pakai tanpa campur air. Menstabilkan suhu mesin dan mencegah karat pada sistem pendingin.",
    spesifikasi: ["Volume: 1 Liter", "Pre-mix, siap pakai", "Anti karat"]
  },
  {
    id: "p7",
    kode: "RG-061",
    nama: "Aki Kering GS GTZ7S 12V",
    kategori: "kelistrikan",
    harga: 285000,
    stok: 12,
    gambar: "images/aki_12_volt.jpg",
    deskripsi:
      "Aki sealed maintenance-free 12V, sudah terisi elektrolit, siap pasang. Cocok untuk motor matic 125-160cc dengan starter elektrik.",
    spesifikasi: ["Tegangan: 12V", "Tipe: VRLA / MF", "Sudah terisi elektrolit"]
  },
  {
    id: "p8",
    kode: "RG-073",
    nama: "Lampu LED Utama G2A AC-DC",
    kategori: "kelistrikan",
    harga: 75000,
    stok: 45,
    gambar: "images/lampu.jpg",
    deskripsi:
      "Lampu depan LED hi-low beam, cahaya putih terang, kompatibel AC maupun DC, pemasangan plug-and-play di soket standar.",
    spesifikasi: ["Tipe: AC-DC universal", "Warna cahaya: Putih 6000K", "Socket: P15D standar"]
  },
  {
    id: "p9",
    kode: "RG-084",
    nama: "Ban Tirelogy 130/70-17",
    kategori: "ban",
    harga: 325000,
    stok: 15,
    gambar: "images/ban.jpg",
    deskripsi:
      "Ban tubeless ukuran 130/70-17, load index 62 (maks 265kg), speed rating S (maks 180km/jam). Traksi baik di jalan basah maupun kering.",
    spesifikasi: ["Ukuran: 130/70-17", "Load index: 62 (265kg)", "Speed rating: S (180km/jam)"]
  }
];

const KATEGORI_LABEL = {
  mesin: "⚙️ Mesin",
  kelistrikan: "🔦 Kelistrikan",
  ban: "🛞 Ban & Velg",
  oli: "🧴 Oli & Filter",
  rem: "🛑 Rem",
  transmisi: "🔗 Transmisi / CVT"
};
