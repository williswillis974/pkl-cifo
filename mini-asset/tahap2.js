const inventaris = [
    { nama: "Laptop", 
      harga: 5000000, 
      kondisi: "Baik" 
    },
    { nama: "Printer", 
      harga: 2000000, 
      kondisi: "Rusak" 
    },
    { nama: "Meja", 
      harga: 750000, 
      kondisi: "Baik" 
    },
    { nama: "Komputer", 
      harga: 7000000, 
      kondisi: "Baik" 
    }
];

console.log("===== STATUS BARANG =====");

inventaris.forEach((barang) => {
    if (barang.kondisi === "Baik") {
        console.log(barang.nama + ": Layak digunakan");
    } else {
        console.log(barang.nama + ": Perlu diperbaiki");
    }
});

console.log("\n===== KATEGORI HARGA =====");

inventaris.forEach((barang) => {
    if (barang.harga < 1000000) {
        console.log(barang.nama + ": Murah");
    } else if (barang.harga <= 5000000) {
        console.log(barang.nama + ": Sedang");
    } else {
        console.log(barang.nama + ": Mahal");
    }
});

console.log("\n===== DAFTAR BARANG =====");

for (let i = 0; i < inventaris.length; i++) {
    console.log(`${i + 1}. ${inventaris[i].nama}`);
}

console.log("\n===== PERULANGAN WHILE =====");

let nomor = 0;

while (nomor < inventaris.length) {
    console.log(inventaris[nomor].nama);
    nomor++;
}

console.log("\n===== MENU =====");

const pilihan = 1;

switch (pilihan) {
    case 1:
        console.log("Menampilkan inventaris");
        break;

    case 2:
        console.log("Menambahkan barang");
        break;

    case 3:
        console.log("Menghapus barang");
        break;

    default:
        console.log("Pilihan tidak tersedia");
}
