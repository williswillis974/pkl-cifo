
const barang = [
    "Laptop",
    "Komputer",
    "Printer",
    "Mouse",
    "Keyboard",
    "Monitor",
    "Proyektor",
    "Speaker",
    "Meja",
    "Kursi"
];


console.log("===== DAFTAR BARANG =====");

barang.forEach((nama, index) => {
    console.log(`${index + 1}. ${nama}`);
});


barang.push("Tablet");

console.log("\nSetelah menambahkan barang:");
console.log(barang);


barang.splice(2, 1);

console.log("\nSetelah menghapus barang:");
console.log(barang);


barang.pop();

console.log("\nSetelah pop:");
console.log(barang);


const cariBarang = "Laptop";

const hasilCari = barang.find((nama) => {
    return nama === cariBarang;
});

if (hasilCari) {
    console.log("\nBarang ditemukan:", hasilCari);
} else {
    console.log("\nBarang tidak ditemukan");
}


console.log("\nJumlah barang:", barang.length);


console.log("Index pertama:", barang[0]);
