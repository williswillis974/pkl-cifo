const namaBarang = ["Spidol Whiteboard", "Penghapus Papan", "Kursi Kelas", "Proyektor"];
const hargaBarang = [15000, 8000, 175000, 4200000];
const kondisiBarang = ["baik", "baik", "rusak", "baik"];

console.log("=== DAFTAR BARANG TAHAP 2 ===");

for (let i = 0; i < namaBarang.length; i++) {
  let statusBarang = "";
  if (kondisiBarang[i] === "baik") {
    statusBarang = "Siap digunakan";
  } else {
    statusBarang = "Perlu perbaikan";
  }

  let kategoriHarga = "";
  if (hargaBarang[i] < 50000) {
    kategoriHarga = "Murah";
  } else if (hargaBarang[i] <= 500000) {
    kategoriHarga = "Sedang";
  } else {
    kategoriHarga = "Mahal";
  }

  console.log(`${i + 1}. ${namaBarang[i]} | Harga: Rp${hargaBarang[i]} (${kategoriHarga}) | Kondisi: ${kondisiBarang[i]} (${statusBarang})`);
}

console.log("\n=== SIMULASI MENU (SWITCH) ===");
const pilihanMenu = 2;

switch (pilihanMenu) {
  case 1:
    console.log("Menu 1: Tampilkan semua barang");
    break;
  case 2:
    console.log("Menu 2: Cek barang yang kondisinya rusak");
    break;
  case 3:
    console.log("Menu 3: Hitung kategori harga barang");
    break;
  default:
    console.log("Menu tidak tersedia");
}

console.log("\n=== CONTOH PERULANGAN WHILE ===");
let hitungan = 1;
while (hitungan <= 2) {
  console.log(`Pengecekan inventaris ke-${hitungan} selesai.`);
  hitungan++;
}