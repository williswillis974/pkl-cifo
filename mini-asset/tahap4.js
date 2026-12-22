const inventaris = [
    {
        id: 1,
        name: "Laptop",
        category: "Elektronik",
        price: 5000000,
        stock: 5,
        condition: "Baik"
    },
    {
        id: 2,
        name: "Komputer",
        category: "Elektronik",
        price: 7000000,
        stock: 3,
        condition: "Baik"
    },
    {
        id: 3,
        name: "Printer",
        category: "Elektronik",
        price: 2000000,
        stock: 2,
        condition: "Rusak"
    },
    {
        id: 4,
        name: "Mouse",
        category: "Aksesoris",
        price: 150000,
        stock: 10,
        condition: "Baik"
    },
    {
        id: 5,
        name: "Keyboard",
        category: "Aksesoris",
        price: 250000,
        stock: 8,
        condition: "Baik"
    },
    {
        id: 6,
        name: "Monitor",
        category: "Elektronik",
        price: 1500000,
        stock: 4,
        condition: "Baik"
    },
    {
        id: 7,
        name: "Proyektor",
        category: "Elektronik",
        price: 3500000,
        stock: 2,
        condition: "Rusak"
    },
    {
        id: 8,
        name: "Speaker",
        category: "Elektronik",
        price: 500000,
        stock: 6,
        condition: "Baik"
    },
    {
        id: 9,
        name: "Meja",
        category: "Furniture",
        price: 750000,
        stock: 7,
        condition: "Baik"
    },
    {
        id: 10,
        name: "Kursi",
        category: "Furniture",
        price: 350000,
        stock: 12,
        condition: "Baik"
    }
];


console.log("===== DATA INVENTARIS =====");

inventaris.forEach((barang) => {
    console.log(`
ID        : ${barang.id}
Nama      : ${barang.name}
Kategori  : ${barang.category}
Harga     : Rp${barang.price}
Stok      : ${barang.stock}
Kondisi   : ${barang.condition}
-----------------------------
`);
});


inventaris[0].stock = 10;


inventaris[2].condition = "Baik";


inventaris[0].lokasi = "Laboratorium Komputer";

console.log("===== SETELAH DIUBAH =====");
console.log(inventaris[0]);
console.log(inventaris[2]);
