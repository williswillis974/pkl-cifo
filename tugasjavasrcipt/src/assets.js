
const VALID_CONDITIONS = ["baik", "rusak"];

function tampilkanInventaris(daftar) {
  console.log("\n=== DAFTAR INVENTARIS SEKOLAH ===");
  if (!Array.isArray(daftar) || daftar.length === 0) {
    console.log("Data inventaris kosong.");
    return;
  }

  daftar.forEach((item, index) => {
    const subtotal = item.price * item.stock;
    console.log(
      `${index + 1}. [ID: ${item.id}] ${item.name} | Kategori: ${item.category} | Harga: Rp${item.price} | Stok: ${item.stock} | Kondisi: ${item.condition} | Nilai: Rp${subtotal}`
    );
  });
}

function tambahBarang(daftar, barangBaru) {
  if (!barangBaru || typeof barangBaru !== "object") {
    return { ok: false, message: "Input barang tidak valid." };
  }

  const { id, name, category, price, stock, condition } = barangBaru;

  if (typeof id !== "number" || id <= 0) {
    return { ok: false, message: "ID harus berupa angka positif." };
  }

  const sudahAda = daftar.some((item) => item.id === id);
  if (sudahAda) {
    return { ok: false, message: `ID ${id} sudah digunakan. Gunakan ID unik.` };
  }

  if (!name || typeof name !== "string" || !category || typeof category !== "string") {
    return { ok: false, message: "Nama dan kategori wajib diisi berupa teks." };
  }

  if (typeof price !== "number" || price < 0 || typeof stock !== "number" || stock < 0) {
    return { ok: false, message: "Harga dan stok harus berupa angka 0 atau lebih." };
  }

  if (!VALID_CONDITIONS.includes(condition)) {
    return { ok: false, message: "Kondisi harus 'baik' atau 'rusak'." };
  }

  const dataBaru = { id, name: name.trim(), category: category.trim(), price, stock, condition };
  daftar.push(dataBaru);
  return { ok: true, message: `Barang '${dataBaru.name}' (ID: ${dataBaru.id}) berhasil ditambahkan.`, data: dataBaru };
}

function cariBarangById(daftar, idDicari) {
  if (typeof idDicari !== "number") {
    return null;
  }
  return daftar.find((item) => item.id === idDicari) || null;
}

function ubahBarangById(daftar, idTarget, perubahan) {
  const item = cariBarangById(daftar, idTarget);
  if (!item) {
    return { ok: false, message: `Barang dengan ID ${idTarget} tidak ditemukan.` };
  }

  if (perubahan.name !== undefined) {
    if (typeof perubahan.name !== "string" || !perubahan.name.trim()) {
      return { ok: false, message: "Nama baru tidak valid." };
    }
    item.name = perubahan.name.trim();
  }

  if (perubahan.category !== undefined) {
    if (typeof perubahan.category !== "string" || !perubahan.category.trim()) {
      return { ok: false, message: "Kategori baru tidak valid." };
    }
    item.category = perubahan.category.trim();
  }

  if (perubahan.price !== undefined) {
    if (typeof perubahan.price !== "number" || perubahan.price < 0) {
      return { ok: false, message: "Harga baru tidak valid." };
    }
    item.price = perubahan.price;
  }

  if (perubahan.stock !== undefined) {
    if (typeof perubahan.stock !== "number" || perubahan.stock < 0) {
      return { ok: false, message: "Stok baru tidak valid." };
    }
    item.stock = perubahan.stock;
  }

  if (perubahan.condition !== undefined) {
    if (!VALID_CONDITIONS.includes(perubahan.condition)) {
      return { ok: false, message: "Kondisi baru harus 'baik' atau 'rusak'." };
    }
    item.condition = perubahan.condition;
  }

  return { ok: true, message: `Barang ID ${idTarget} berhasil diperbarui.`, data: item };
}

function hapusBarangById(daftar, idTarget) {
  const index = daftar.findIndex((item) => item.id === idTarget);
  if (index === -1) {
    return { ok: false, message: `Barang dengan ID ${idTarget} tidak ditemukan untuk dihapus.` };
  }

  const [dihapus] = daftar.splice(index, 1);
  return { ok: true, message: `Barang '${dihapus.name}' (ID: ${idTarget}) berhasil dihapus.`, data: dihapus };
}

const filterByKategori = (daftar, kategori) =>
  daftar.filter((item) => item.category.toLowerCase() === String(kategori).toLowerCase());

const filterByKondisi = (daftar, kondisi) =>
  daftar.filter((item) => item.condition.toLowerCase() === String(kondisi).toLowerCase());

function hitungTotalStok(daftar) {
  return daftar.reduce((total, item) => total + item.stock, 0);
}

function hitungTotalNilaiInventaris(daftar) {
  return daftar.reduce((total, item) => total + item.price * item.stock, 0);
}

function statistikKondisi(daftar) {
  return daftar.reduce(
    (rekap, item) => {
      if (item.condition === "baik") rekap.baik += 1;
      if (item.condition === "rusak") rekap.rusak += 1;
      return rekap;
    },
    { baik: 0, rusak: 0 }
  );
}

module.exports = {
  tampilkanInventaris,
  tambahBarang,
  cariBarangById,
  ubahBarangById,
  hapusBarangById,
  filterByKategori,
  filterByKondisi,
  hitungTotalStok,
  hitungTotalNilaiInventaris,
  statistikKondisi
};