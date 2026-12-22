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
        name: "Printer",
        category: "Elektronik",
        price: 2000000,
        stock: 2,
        condition: "Rusak"
    },
    {
        id: 3,
        name: "Meja",
        category: "Furniture",
        price: 750000,
        stock: 7,
        condition: "Baik"
    },
    {
        id: 4,
        name: "Komputer",
        category: "Elektronik",
        price: 7000000,
        stock: 0,
        condition: "Rusak"
    }
];


console.log("===== FOREACH =====");

inventaris.forEach(function (barang) {
    console.log(barang.name);
});


console.log("\n===== MAP =====");

const namaBarang = inventaris.map((barang) => {
    return barang.name;
});

console.log(namaBarang);


console.log("\n===== FILTER =====");

const barangRusak = inventaris.filter(
    barang => barang.condition === "Rusak"
);

console.log(barangRusak);


console.log("\n===== FIND =====");

const barangDicari = inventaris.find(
    barang => barang.id === 1
);

console.log(barangDicari);


console.log("\n===== SOME =====");

const stokKosong = inventaris.some(
    barang => barang.stock === 0
);

console.log("Apakah ada stok kosong?", stokKosong);


console.log("\n===== REDUCE =====");

const totalInventaris = inventaris.reduce(
    (total, barang) => {
        return total + (barang.price * barang.stock);
    },
    0
);

console.log("Total nilai inventaris: Rp" + totalInventaris);
