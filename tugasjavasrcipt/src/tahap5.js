
const assets = [
  { id: 1, name: "Spidol Whiteboard", category: "ATK", price: 15000, stock: 25, condition: "baik" },
  { id: 2, name: "Penghapus Papan", category: "ATK", price: 8000, stock: 18, condition: "baik" },
  { id: 3, name: "Kursi Kelas", category: "Furniture", price: 175000, stock: 30, condition: "rusak" },
  { id: 4, name: "Meja Guru", category: "Furniture", price: 650000, stock: 6, condition: "baik" },
  { id: 5, name: "Proyektor LCD", category: "Elektronik", price: 4200000, stock: 2, condition: "baik" }
];

// 1. Menampilkan seluruh barang (function declaration)
function tampilkanSemuaBarang(daftar) {
  console.log("\n=== DAFTAR BARANG ===");
  if (daftar.length === 0) {
    console.log("Belum ada data barang.");
    return;
  }

  for (let i = 0; i < daftar.length; i++) {
    const item = daftar[i];
    console.log(
      `${i + 1}. [ID: ${item.id}] ${item.name} | Kategori: ${item.category} | Harga: Rp${item.price} | Stok: ${item.stock} | Kondisi: ${item.condition}`
    );
  }
}

// 2. Menambahkan barang baru
function tambahBarang(daftar, barangBaru) {
  daftar.push(barangBaru);
  return barangBaru;
}

// 3. Mencari barang berdasarkan ID
function cariBarangById(daftar, idDicari) {
  for (let i = 0; i < daftar.length; i++) {
    if (daftar[i].id === idDicari) {
      return daftar[i];
    }
  }
  return null;
}

// 4. Mengubah data barang berdasarkan ID
function ubahBarangById(daftar, idTarget, dataBaru) {
  const barang = cariBarangById(daftar, idTarget);
  if (!barang) {
    return null;
  }

  if (dataBaru.name !== undefined) barang.name = dataBaru.name;
  if (dataBaru.category !== undefined) barang.category = dataBaru.category;
  if (dataBaru.price !== undefined) barang.price = dataBaru.price;
  if (dataBaru.stock !== undefined) barang.stock = dataBaru.stock;
  if (dataBaru.condition !== undefined) barang.condition = dataBaru.condition;

  return barang;
}

// 5. Menghapus barang berdasarkan ID
function hapusBarangById(daftar, idTarget) {
  for (let i = 0; i < daftar.length; i++) {
    if (daftar[i].id === idTarget) {
      const terhapus = daftar.splice(i, 1);
      return terhapus[0];
    }
  }
  return null;
}

// Contoh arrow function kecil untuk merapikan teks label
const formatLabelId = (id) => `ID-${id}`;

// --- UJI COBA FUNCTION ---
tampilkanSemuaBarang(assets);

console.log("\n--- Tambah Barang ---");
const ditambah = tambahBarang(assets, {
  id: 6,
  name: "Papan Tulis",
  category: "Perlengkapan",
  price: 480000,
  stock: 5,
  condition: "baik"
});
console.log(`Berhasil menambah ${formatLabelId(ditambah.id)}: ${ditambah.name}`);

console.log("\n--- Cari Barang ---");
const ditemukan = cariBarangById(assets, 3);
console.log(ditemukan ? `Ketemu: ${ditemukan.name} (kondisi: ${ditemukan.condition})` : "Barang tidak ditemukan");

console.log("\n--- Ubah Barang ---");
const diubah = ubahBarangById(assets, 3, { stock: 20, condition: "baik" });
console.log(diubah ? `Berhasil ubah ${diubah.name} -> stok: ${diubah.stock}, kondisi: ${diubah.condition}` : "ID tidak ditemukan untuk diubah");

console.log("\n--- Hapus Barang ---");
const dihapus = hapusBarangById(assets, 2);
console.log(dihapus ? `Berhasil hapus: ${dihapus.name}` : "ID tidak ditemukan untuk dihapus");

tampilkanSemuaBarang(assets);