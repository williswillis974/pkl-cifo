let inventaris = [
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
    }
];


function tampilkanBarang() {
    console.log("\n===== DATA INVENTARIS =====");

    inventaris.forEach((barang) => {
        console.log(barang);
    });
}


function tambahBarang(name, category, price, stock, condition) {
    const barangBaru = {
        id: inventaris.length > 0
            ? Math.max(...inventaris.map(b => b.id)) + 1
            : 1,
        name,
        category,
        price,
        stock,
        condition
    };

    inventaris.push(barangBaru);

    return barangBaru;
}


function cariBarang(id) {
    return inventaris.find((barang) => barang.id === id);
}


function ubahBarang(id, dataBaru) {
    const barang = cariBarang(id);

    if (!barang) {
        return false;
    }

    Object.assign(barang, dataBaru);

    return true;
}


function hapusBarang(id) {
    const index = inventaris.findIndex(
        (barang) => barang.id === id
    );

    if (index === -1) {
        return false;
    }

    inventaris.splice(index, 1);

    return true;
}


tampilkanBarang();

console.log("\n===== TAMBAH BARANG =====");

const barangBaru = tambahBarang(
    "Tablet",
    "Elektronik",
    3000000,
    4,
    "Baik"
);

console.log("Berhasil menambahkan:", barangBaru);

console.log("\n===== CARI BARANG =====");
console.log(cariBarang(1));

console.log("\n===== UBAH BARANG =====");

console.log(
    "Hasil ubah:",
    ubahBarang(1, { stock: 15 })
);

console.log(cariBarang(1));

console.log("\n===== HAPUS BARANG =====");

console.log("Hasil hapus:", hapusBarang(2));

tampilkanBarang();
