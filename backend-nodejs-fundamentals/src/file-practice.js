const fs = require("node:fs/promises");
const path = require("node:path");

const lokasiFileAssets = path.join(__dirname, "..", "data", "assets.json");

async function bacaDataInventaris(filePath = lokasiFileAssets) {
  const kontenMentah = await fs.readFile(filePath, "utf-8");
  const data = JSON.parse(kontenMentah);

  if (!Array.isArray(data)) {
    throw new Error("Format JSON harus berupa array data inventaris.");
  }

  return data;
}

async function simpanDataInventaris(data, filePath = lokasiFileAssets) {
  const kontenJson = JSON.stringify(data, null, 2);
  await fs.writeFile(filePath, kontenJson, "utf-8");
}

async function jalankanLatihanFile() {
  try {
    // 1 & 2. Baca file JSON dan ubah menjadi Array of Objects
    const inventarisAwal = await bacaDataInventaris();

    // 3. Tampilkan seluruh data dan nama setiap barang
    console.log("--- Data inventaris saat ini ---");
    console.log(inventarisAwal);

    console.log("\n--- Nama setiap barang ---");
    inventarisAwal.forEach((item, index) => {
      console.log(`${index + 1}. ${item.name}`);
    });

    // 4. Tambahkan satu object inventaris baru ke array
    const idBerikutnya =
      inventarisAwal.reduce((maxId, item) => Math.max(maxId, Number(item.id) || 0), 0) + 1;

    const barangBaru = {
      id: idBerikutnya,
      name: "Kursi",
      category: "Furniture",
      price: 450000,
      stock: 15,
      condition: "Baik"
    };

    const dataDiperbarui = [...inventarisAwal, barangBaru];

    // 5. Simpan kembali data menggunakan writeFile() dan JSON.stringify()
    await simpanDataInventaris(dataDiperbarui);
    console.log(`\nBerhasil menambahkan "${barangBaru.name}" (id: ${barangBaru.id}) dan menyimpan ke file.`);

    // 7. Baca ulang file untuk membuktikan perubahan tersimpan
    const dataTerbaru = await bacaDataInventaris();
    console.log("\n--- Hasil baca ulang setelah disimpan ---");
    console.log(dataTerbaru);
  } catch (err) {
    // 6. Tangani file tidak ditemukan atau JSON tidak valid menggunakan try/catch
    if (err.code === "ENOENT") {
      console.error("Error: File data/assets.json tidak ditemukan.", err.message);
    } else if (err instanceof SyntaxError) {
      console.error("Error: Isi file JSON tidak valid.", err.message);
    } else {
      console.error("Error saat memproses file:", err.message);
    }
  }
}

jalankanLatihanFile();