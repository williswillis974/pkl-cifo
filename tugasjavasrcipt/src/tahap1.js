
const kodeBarang1 = "BRG-001";
const namaBarang1 = "Spidol Whiteboard";
const kategoriBarang1 = "ATK";
const hargaBarang1 = 15000;
const kondisiBarang1 = "baik";

const kodeBarang2 = "BRG-002";
const namaBarang2 = "Penghapus Papan";
const kategoriBarang2 = "ATK";
const hargaBarang2 = 8000;
const kondisiBarang2 = "baik";

const kodeBarang3 = "BRG-003";
const namaBarang3 = "Kursi Kelas";
const kategoriBarang3 = "Furniture";
const hargaBarang3 = 175000;
const kondisiBarang3 = "rusak";

console.log("=== DAFTAR BARANG TAHAP 1 ===");
console.log(`Barang 1: [${kodeBarang1}] ${namaBarang1} | Kategori: ${kategoriBarang1} | Harga: Rp${hargaBarang1} | Kondisi: ${kondisiBarang1}`);
console.log(`Barang 2: [${kodeBarang2}] ${namaBarang2} | Kategori: ${kategoriBarang2} | Harga: Rp${hargaBarang2} | Kondisi: ${kondisiBarang2}`);
console.log(`Barang 3: [${kodeBarang3}] ${namaBarang3} | Kategori: ${kategoriBarang3} | Harga: Rp${hargaBarang3} | Kondisi: ${kondisiBarang3}`);

let totalHarga = hargaBarang1 + hargaBarang2 + hargaBarang3;
console.log("--------------------------------");
console.log(`Total Harga: Rp${totalHarga}`);