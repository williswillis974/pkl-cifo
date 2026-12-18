
const { initialAssets } = require("./data");
const {
  tampilkanInventaris,
  tambahBarang,
  cariBarangById,
  ubahBarangById,
  hapusBarangById,
  filterByKategori,
  filterByKondisi,
  hitungTotalStok,
  hitungTotalNilaiInventaris,
  statistikKondisi
} = require("./assets");

const assets = [...initialAssets];

// 1. Tampilkan seluruh data inventaris
tampilkanInventaris(assets);

// 2. Tambah barang baru dengan ID unik & uji validasi input/ID ganda
console.log("\n=== TAMBAH BARANG ===");
console.log(
  tambahBarang(assets, {
    id: 11,
    name: "Speaker Aktif",
    category: "Elektronik",
    price: 950000,
    stock: 3,
    condition: "baik"
  }).message
);
console.log(
  tambahBarang(assets, {
    id: 1,
    name: "Duplikat ID",
    category: "ATK",
    price: 10000,
    stock: 1,
    condition: "baik"
  }).message
);

// 3. Cari barang berdasarkan ID (ditemukan & tidak ditemukan)
console.log("\n=== CARI BARANG BY ID ===");
const ditemukan = cariBarangById(assets, 5);
console.log("Cari ID 5:", ditemukan || "Tidak ditemukan");
const tidakDitemukan = cariBarangById(assets, 999);
console.log("Cari ID 999:", tidakDitemukan || "Barang dengan ID 999 tidak ditemukan");

// 4. Ubah informasi barang
console.log("\n=== UBAH BARANG ===");
console.log(ubahBarangById(assets, 8, { stock: 5, condition: "baik" }).message);
console.log(ubahBarangById(assets, 999, { stock: 1 }).message);

// 5. Hapus barang berdasarkan ID
console.log("\n=== HAPUS BARANG ===");
console.log(hapusBarangById(assets, 2).message);
console.log(hapusBarangById(assets, 999).message);

// 6. Filter berdasarkan kategori dan kondisi
console.log("\n=== FILTER KATEGORI & KONDISI ===");
console.log("Kategori Elektronik:", filterByKategori(assets, "Elektronik").map((i) => i.name));
console.log("Kondisi Rusak:", filterByKondisi(assets, "rusak").map((i) => i.name));

// 7. Ringkasan stok, nilai inventaris, dan statistik kondisi
console.log("\n=== RINGKASAN INVENTARIS ===");
const rekapKondisi = statistikKondisi(assets);
console.log("Total seluruh stok barang:", hitungTotalStok(assets));
console.log("Total nilai inventaris (harga x stok): Rp" + hitungTotalNilaiInventaris(assets));
console.log(`Statistik jumlah jenis barang berdasarkan kondisi -> Baik: ${rekapKondisi.baik}, Rusak: ${rekapKondisi.rusak}`);