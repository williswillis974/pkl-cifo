
const satuBarang = {
  id: 1,
  name: "Spidol Whiteboard",
  category: "ATK",
  price: 15000,
  stock: 25,
  condition: "baik"
};

console.log("=== CONTOH 1 OBJECT BARANG ===");
console.log(satuBarang.name, "- Harga:", satuBarang.price);

const assets = [
  { id: 1, name: "Spidol Whiteboard", category: "ATK", price: 15000, stock: 25, condition: "baik" },
  { id: 2, name: "Penghapus Papan", category: "ATK", price: 8000, stock: 18, condition: "baik" },
  { id: 3, name: "Kursi Kelas", category: "Furniture", price: 175000, stock: 30, condition: "rusak" },
  { id: 4, name: "Meja Guru", category: "Furniture", price: 650000, stock: 6, condition: "baik" },
  { id: 5, name: "Proyektor LCD", category: "Elektronik", price: 4200000, stock: 2, condition: "baik" },
  { id: 6, name: "Papan Tulis", category: "Perlengkapan", price: 480000, stock: 5, condition: "baik" },
  { id: 7, name: "Laptop Lab", category: "Elektronik", price: 6500000, stock: 12, condition: "baik" },
  { id: 8, name: "Kabel HDMI", category: "Elektronik", price: 75000, stock: 10, condition: "rusak" },
  { id: 9, name: "Lemari Arsip", category: "Furniture", price: 1250000, stock: 4, condition: "baik" },
  { id: 10, name: "Kipas Angin", category: "Elektronik", price: 320000, stock: 8, condition: "rusak" }
];

console.log("\n=== DAFTAR ARRAY OF OBJECTS (10 BARANG) ===");
for (let i = 0; i < assets.length; i++) {
  const item = assets[i];
  console.log(
    `${i + 1}. [ID: ${item.id}] ${item.name} | Kategori: ${item.category} | Harga: Rp${item.price} | Stok: ${item.stock} | Kondisi: ${item.condition}`
  );
}

console.log("\n=== UBAH STOCK & CONDITION SALAH SATU BARANG ===");
// Mengubah barang index ke-2 (ID 3: Kursi Kelas)
assets[2].stock = 22;
assets[2].condition = "baik";
console.log(`Setelah diubah -> ${assets[2].name}: Stok = ${assets[2].stock}, Kondisi = ${assets[2].condition}`);

console.log("\n=== TAMBAH PROPERTY BARU PADA OBJECT ===");
for (let i = 0; i < assets.length; i++) {
  assets[i].location = "Gudang Utama";
}
console.log(`Property baru 'location' pada ${assets[0].name}:`, assets[0].location);