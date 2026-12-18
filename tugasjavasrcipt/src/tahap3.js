
const daftarBarang = [
  "Spidol Whiteboard",
  "Penghapus Papan",
  "Kursi Kelas",
  "Meja Guru",
  "Proyektor",
  "Papan Tulis",
  "Laptop Lab",
  "Kabel HDMI",
  "Lemari Arsip",
  " Kipas Angin"
];

console.log("=== 1. DAFTAR AWAL BARANG ===");
for (let i = 0; i < daftarBarang.length; i++) {
  console.log(`${i + 1}. ${daftarBarang[i]}`);
}
console.log("Jumlah barang awal:", daftarBarang.length);

console.log("\n=== 2. TAMBAH BARANG DENGAN push() ===");
daftarBarang.push("Printer Kantor");
console.log("Setelah push 'Printer Kantor', jumlah barang:", daftarBarang.length);

console.log("\n=== 3. HAPUS BARANG TERAKHIR DENGAN pop() ===");
const barangDihapusPop = daftarBarang.pop();
console.log("Barang yang di-pop:", barangDihapusPop);
console.log("Jumlah barang sekarang:", daftarBarang.length);

console.log("\n=== 4. HAPUS BERDASARKAN INDEX DENGAN splice() ===");
const indexHapus = 2; // menghapus index ke-2 ("Kursi Kelas")
const barangDihapusSplice = daftarBarang.splice(indexHapus, 1);
console.log(`Menghapus index ke-${indexHapus}:`, barangDihapusSplice[0]);

console.log("\n=== 5. CARI BARANG BERDASARKAN NAMA ===");
const namaDicari = "Laptop Lab";
let ditemukan = false;

for (let i = 0; i < daftarBarang.length; i++) {
  if (daftarBarang[i].trim().toLowerCase() === namaDicari.toLowerCase()) {
    console.log(`Barang "${namaDicari}" ditemukan di urutan ke-${i + 1} (index ${i}).`);
    ditemukan = true;
    break;
  }
}

if (!ditemukan) {
  console.log(`Barang "${namaDicari}" tidak ditemukan.`);
}

console.log("\n=== 6. DAFTAR AKHIR BARANG ===");
for (let i = 0; i < daftarBarang.length; i++) {
  console.log(`${i + 1}. ${daftarBarang[i].trim()}`);
}
console.log("Total jumlah barang akhir:", daftarBarang.length);