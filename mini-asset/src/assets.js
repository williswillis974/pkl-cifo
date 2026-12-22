const inventaris = require("./data");


function tampilkanBarang() {
    console.log("\n===== DATA INVENTARIS =====");

    if (inventaris.length === 0) {
        console.log("Data inventaris masih kosong.");
        return;
    }

    inventaris.forEach((barang) => {
        console.log(`
ID        : ${barang.id}
Nama      : ${barang.name}
Kategori  : ${barang.category}
Harga     : Rp${barang.price.toLocaleString("id-ID")}
Stok      : ${barang.stock}
Kondisi   : ${barang.condition}
----------------------------
`);
    });
}


function tambahBarang(name, category, price, stock, condition) {
    if (
        !name.trim() ||
        !category.trim() ||
        !Number.isFinite(price) ||
        !Number.isInteger(stock) ||
        !["Baik", "Rusak"].includes(condition) ||
        price < 0 ||
        stock < 0
    ) {
        return false;
    }

    const idBaru = inventaris.length > 0
        ? Math.max(...inventaris.map(barang => barang.id)) + 1
        : 1;

    const barangBaru = {
        id: idBaru,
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

    const dataValid =
        dataBaru.name.trim() !== "" &&
        dataBaru.category.trim() !== "" &&
        Number.isFinite(dataBaru.price) &&
        dataBaru.price >= 0 &&
        Number.isInteger(dataBaru.stock) &&
        dataBaru.stock >= 0 &&
        ["Baik", "Rusak"].includes(dataBaru.condition);

    if (!dataValid) {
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


function filterKategori(kategori) {
    return inventaris.filter(
        barang =>
            barang.category.toLowerCase() === kategori.toLowerCase()
    );
}


function filterKondisi(kondisi) {
    return inventaris.filter(
        barang =>
            barang.condition.toLowerCase() === kondisi.toLowerCase()
    );
}


function totalStok() {
    return inventaris.reduce(
        (total, barang) => total + barang.stock,
        0
    );
}


function totalNilaiInventaris() {
    return inventaris.reduce(
        (total, barang) => {
            return total + (barang.price * barang.stock);
        },
        0
    );
}


function statistikKondisi() {
    const baik = inventaris.filter(
        barang => barang.condition === "Baik"
    ).length;

    const rusak = inventaris.filter(
        barang => barang.condition === "Rusak"
    ).length;

    return {
        baik,
        rusak,
        total: inventaris.length
    };
}


module.exports = {
    tampilkanBarang,
    tambahBarang,
    cariBarang,
    ubahBarang,
    hapusBarang,
    filterKategori,
    filterKondisi,
    totalStok,
    totalNilaiInventaris,
    statistikKondisi
};
