// 1. Tiga function yang masing-masing mengembalikan Promise dengan setTimeout()
function cekKoneksiServer(gagal = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (gagal) {
        reject(new Error("Koneksi ke server gagal"));
        return;
      }
      resolve("Koneksi server berhasil");
    }, 600);
  });
}

function autentikasiPetugas(gagal = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (gagal) {
        reject(new Error("Autentikasi petugas gagal"));
        return;
      }
      resolve("Petugas terverifikasi");
    }, 500);
  });
}

function siapkanLaporanInventaris(gagal = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (gagal) {
        reject(new Error("Gagal menyiapkan laporan inventaris"));
        return;
      }
      resolve("Laporan inventaris siap");
    }, 400);
  });
}

// 2. Menjalankan Promise menggunakan .then() dan .catch()
console.log("--- Uji 1: .then() dan .catch() ---");
cekKoneksiServer()
  .then((hasil1) => {
    console.log(hasil1);
    return autentikasiPetugas();
  })
  .then((hasil2) => {
    console.log(hasil2);
    return siapkanLaporanInventaris();
  })
  .then((hasil3) => {
    console.log(hasil3);
  })
  .catch((err) => {
    console.error("Terjadi error pada rantai .then():", err.message);
  });

// 6. Simulasi mengambil data inventaris dengan jeda waktu 2 detik
function ambilDataInventaris(gagal = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (gagal) {
        reject(new Error("Timeout saat mengambil data inventaris"));
        return;
      }
      resolve([
        { id: 1, name: "Laptop", category: "Elektronik", price: 7500000, stock: 5, condition: "Baik" },
        { id: 2, name: "Proyektor", category: "Elektronik", price: 4500000, stock: 2, condition: "Rusak" },
        { id: 3, name: "Meja", category: "Furniture", price: 800000, stock: 10, condition: "Baik" }
      ]);
    }, 2000);
  });
}

// 3 & 4. Menggunakan async/await dan try/catch (termasuk uji error)
async function jalankanAlurDenganAwait(simulasiGagal = false) {
  console.log("\n--- Uji 2: async/await dengan try/catch ---");
  try {
    const step1 = await cekKoneksiServer();
    console.log(step1);

    const step2 = await autentikasiPetugas();
    console.log(step2);

    const step3 = await siapkanLaporanInventaris(simulasiGagal);
    console.log(step3);

    const inventaris = await ambilDataInventaris();
    console.log("Data inventaris (setelah jeda 2 detik):", inventaris);
  } catch (err) {
    console.error("Ditangkap oleh try/catch:", err.message);
  }
}

// 5. Perbandingan urutan output: dipanggil tanpa menunggu vs dengan await
console.log("\n--- Uji 3: Perbandingan urutan tanpa await vs dengan await ---");
console.log("A. Sebelum memanggil fungsi async");
jalankanAlurDenganAwait(false);
console.log("B. Langsung setelah memanggil fungsi async (tanpa await di pemanggil luar)");

// Contoh tambahan untuk menguji blok catch (bisa di-uncomment saat mencoba):
// setTimeout(() => {
//   jalankanAlurDenganAwait(true);
// }, 3000);