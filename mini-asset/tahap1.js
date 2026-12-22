const namaBarang1 = "Laptop";
const kodeBarang1 = "BRG001";
const kategori1 = "Elektronik";
const harga1 = 5000000;
const kondisi1 = "Baik";

const namaBarang2 = "Printer";
const kodeBarang2 = "BRG002";
const kategori2 = "Elektronik";
const harga2 = 2000000;
const kondisi2 = "Rusak";

const namaBarang3 = "Meja";
const kodeBarang3 = "BRG003";
const kategori3 = "Furniture";
const harga3 = 750000;
const kondisi3 = "Baik";

console.log("===== DATA INVENTARIS =====");

console.log(`
Nama     : ${namaBarang1}
Kode     : ${kodeBarang1}
Kategori : ${kategori1}
Harga    : Rp${harga1}
Kondisi  : ${kondisi1}
`);

console.log(`
Nama     : ${namaBarang2}
Kode     : ${kodeBarang2}
Kategori : ${kategori2}
Harga    : Rp${harga2}
Kondisi  : ${kondisi2}
`);

console.log(`
Nama     : ${namaBarang3}
Kode     : ${kodeBarang3}
Kategori : ${kategori3}
Harga    : Rp${harga3}
Kondisi  : ${kondisi3}
`);

const totalHarga = harga1 + harga2 + harga3;

console.log("Total Harga: Rp" + totalHarga);

const tersedia = true;
console.log("Barang tersedia:", tersedia);