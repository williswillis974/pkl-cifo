const assets = require("./assets");
const readline = require("readline");


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


function tanya(pertanyaan) {
    return new Promise((resolve) => {
        rl.question(pertanyaan, resolve);
    });
}


async function inputAngka(pertanyaan) {
    const jawaban = await tanya(pertanyaan);
    return Number(jawaban);
}


function tampilkanMenu() {
    console.log("\n==================================");
    console.log("       MINI ASSET MANAGEMENT");
    console.log("==================================");
    console.log("1. Tampilkan seluruh barang");
    console.log("2. Tambah barang");
    console.log("3. Cari barang berdasarkan ID");
    console.log("4. Ubah informasi barang");
    console.log("5. Hapus barang");
    console.log("6. Filter berdasarkan kategori");
    console.log("7. Filter berdasarkan kondisi");
    console.log("8. Hitung total stok");
    console.log("9. Hitung total nilai inventaris");
    console.log("10. Statistik kondisi barang");
    console.log("0. Keluar");
    console.log("==================================");
}


async function menuTambahBarang() {
    console.log("\n===== TAMBAH BARANG =====");

    const name = (await tanya("Nama barang: ")).trim();
    const category = (await tanya("Kategori: ")).trim();
    const price = await inputAngka("Harga: ");
    const stock = await inputAngka("Stok: ");
    const condition = (await tanya("Kondisi (Baik/Rusak): ")).trim();

    const hasil = assets.tambahBarang(
        name,
        category,
        price,
        stock,
        condition
    );

    if (hasil) {
        console.log("\nBarang berhasil ditambahkan!");
        console.log(hasil);
    } else {
        console.log("\nData tidak valid. Silakan periksa input.");
    }
}


async function menuCariBarang() {
    console.log("\n===== CARI BARANG =====");

    const id = await inputAngka("Masukkan ID barang: ");

    if (!Number.isInteger(id) || id <= 0) {
        console.log("ID tidak valid.");
        return;
    }

    const hasil = assets.cariBarang(id);

    if (hasil) {
        console.log("Barang ditemukan:");
        console.log(hasil);
    } else {
        console.log("Barang dengan ID tersebut tidak ditemukan.");
    }
}


async function menuUbahBarang() {
    console.log("\n===== UBAH BARANG =====");

    const id = await inputAngka("Masukkan ID barang: ");

    if (!Number.isInteger(id) || id <= 0) {
        console.log("ID tidak valid.");
        return;
    }

    const barang = assets.cariBarang(id);

    if (!barang) {
        console.log("Barang tidak ditemukan.");
        return;
    }

    console.log("Data lama:", barang);

    const name = (await tanya("Nama baru: ")).trim();
    const category = (await tanya("Kategori baru: ")).trim();
    const price = await inputAngka("Harga baru: ");
    const stock = await inputAngka("Stok baru: ");
    const condition = (await tanya("Kondisi baru (Baik/Rusak): ")).trim();

    const berhasil = assets.ubahBarang(id, {
        name,
        category,
        price,
        stock,
        condition
    });

    if (berhasil) {
        console.log("Data berhasil diubah!");
    } else {
        console.log("Data tidak valid.");
    }
}


async function menuHapusBarang() {
    console.log("\n===== HAPUS BARANG =====");

    const id = await inputAngka("Masukkan ID barang: ");

    if (!Number.isInteger(id) || id <= 0) {
        console.log("ID tidak valid.");
        return;
    }

    const berhasil = assets.hapusBarang(id);

    if (berhasil) {
        console.log("Barang berhasil dihapus!");
    } else {
        console.log("Barang tidak ditemukan.");
    }
}


async function menuFilterKategori() {
    console.log("\n===== FILTER KATEGORI =====");

    const kategori = (await tanya("Masukkan kategori: ")).trim();

    const hasil = assets.filterKategori(kategori);

    if (hasil.length === 0) {
        console.log("Barang dengan kategori tersebut tidak ditemukan.");
        return;
    }

    hasil.forEach((barang) => {
        console.log(barang);
    });
}


async function menuFilterKondisi() {
    console.log("\n===== FILTER KONDISI =====");

    const kondisi = (await tanya("Masukkan kondisi (Baik/Rusak): ")).trim();

    if (!["Baik", "Rusak"].includes(kondisi)) {
        console.log("Kondisi tidak valid.");
        return;
    }

    const hasil = assets.filterKondisi(kondisi);

    if (hasil.length === 0) {
        console.log("Tidak ada barang dengan kondisi tersebut.");
        return;
    }

    hasil.forEach((barang) => {
        console.log(barang);
    });
}


function menuTotalStok() {
    console.log("\n===== TOTAL STOK =====");
    console.log("Total seluruh stok:", assets.totalStok());
}


function menuTotalNilai() {
    console.log("\n===== TOTAL NILAI INVENTARIS =====");

    const total = assets.totalNilaiInventaris();

    console.log("Total nilai: Rp" + total.toLocaleString("id-ID"));
}


function menuStatistik() {
    console.log("\n===== STATISTIK KONDISI =====");

    const statistik = assets.statistikKondisi();

    console.log("Barang baik  :", statistik.baik);
    console.log("Barang rusak :", statistik.rusak);
    console.log("Total barang :", statistik.total);
}


async function main() {
    console.log("Selamat datang di Mini Asset Management!");

    let berjalan = true;

    while (berjalan) {
        tampilkanMenu();

        const pilihan = (await tanya("Pilih menu: ")).trim();

        switch (pilihan) {
            case "1":
                assets.tampilkanBarang();
                break;

            case "2":
                await menuTambahBarang();
                break;

            case "3":
                await menuCariBarang();
                break;

            case "4":
                await menuUbahBarang();
                break;

            case "5":
                await menuHapusBarang();
                break;

            case "6":
                await menuFilterKategori();
                break;

            case "7":
                await menuFilterKondisi();
                break;

            case "8":
                menuTotalStok();
                break;

            case "9":
                menuTotalNilai();
                break;

            case "10":
                menuStatistik();
                break;

            case "0":
                console.log("\nTerima kasih telah menggunakan program!");
                berjalan = false;
                break;

            default:
                console.log("Pilihan tidak tersedia. Silakan coba lagi.");
        }
    }

    rl.close();
}

// Menjalankan program
main().catch((error) => {
    console.error("Terjadi kesalahan:", error);
    rl.close();
});
