
const assets = [
  { id: 1, name: "Spidol Whiteboard", category: "ATK", price: 15000, stock: 25, condition: "baik" },
  { id: 2, name: "Penghapus Papan", category: "ATK", price: 8000, stock: 0, condition: "baik" },
  { id: 3, name: "Kursi Kelas", category: "Furniture", price: 175000, stock: 30, condition: "rusak" },
  { id: 4, name: "Meja Guru", category: "Furniture", price: 650000, stock: 6, condition: "baik" },
  { id: 5, name: "Proyektor LCD", category: "Elektronik", price: 4200000, stock: 2, condition: "rusak" }
];

// 1. forEach(): menampilkan seluruh barang (contoh callback function biasa)
console.log("=== 1. TAMPILKAN SEMUA BARANG (forEach) ===");
assets.forEach(function (item, index) {
  console.log(`${index + 1}. [ID: ${item.id}] ${item.name} | Harga: Rp${item.price} | Stok: ${item.stock} | Kondisi: ${item.condition}`);
});

// 2. map(): membuat array baru hanya berisi nama barang (callback arrow function)
console.log("\n=== 2. DAFTAR NAMA BARANG (map) ===");
const daftarNamaBarang = assets.map((item) => item.name);
console.log(daftarNamaBarang);

// 3. filter(): menyaring barang dengan kondisi rusak
console.log("\n=== 3. BARANG KONDISI RUSAK (filter) ===");
const barangRusak = assets.filter((item) => item.condition === "rusak");
console.log(barangRusak);

// 4. find(): mencari satu barang pertama berdasarkan ID
console.log("\n=== 4. CARI BARANG ID 4 (find) ===");
const barangDicari = assets.find((item) => item.id === 4);
console.log(barangDicari || "Barang tidak ditemukan");

// 5. some(): mengecek apakah minimal ada satu barang dengan stok 0
console.log("\n=== 5. CEK STOK 0 (some) ===");
const adaStokHabis = assets.some((item) => item.stock === 0);
console.log("Apakah ada barang dengan stok 0?", adaStokHabis);

// 6. reduce(): menghitung total nilai inventaris (price * stock)
console.log("\n=== 6. TOTAL NILAI INVENTARIS (reduce) ===");
const totalNilaiInventaris = assets.reduce(function (akumulasi, item) {
  return akumulasi + item.price * item.stock;
}, 0);
console.log(`Total nilai inventaris: Rp${totalNilaiInventaris}`);