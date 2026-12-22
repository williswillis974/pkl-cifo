const students = [
  {
    name: "Andi",
    score: 90
  },
  {
    name: "Budi", // Di gambar pertama tertulis "nisa", silakan sesuaikan jika perlu
    score: 65
  },
  {
    name: "Caca", // Di gambar pertama tertulis "mutia", silakan sesuaikan jika perlu
    score: 80
  },
  {
    name: "Dina", // Di gambar pertama tertulis "kirana", silakan sesuaikan jika perlu
    score: 55
  }
];

let totalNilai = 0;
let jumlahLulus = 0;
let jumlahTidakLulus = 0;

for (let i = 0; i < students.length; i++) {
  let grade = "";

  // Menentukan Grade berdasarkan nilai
  if (students[i].score >= 85) {
    grade = "A";
  } else if (students[i].score >= 75) {
    grade = "B";
  } else if (students[i].score >= 60) {
    grade = "C";
  } else {
    grade = "D";
  }

  // Menghitung jumlah Lulus dan Tidak Lulus (KKM 75)
  if (students[i].score >= 75) {
    jumlahLulus++;
  } else {
    jumlahTidakLulus++;
  }

  // Menjumlahkan semua nilai untuk menghitung rata-rata
  totalNilai += students[i].score;

  // Menampilkan data masing-masing siswa
  console.log("Nama : " + students[i].name);
  console.log("Nilai : " + students[i].score);
  console.log("Grade : " + grade);
  console.log(""); // Memberi jarak baris kosong
}

// Menghitung rata-rata nilai
let rataRata = totalNilai / students.length;

// Menampilkan ringkasan akhir
console.log("======================");
console.log("Jumlah Siswa : " + students.length);
console.log("Lulus : " + jumlahLulus);
console.log("Tidak Lulus : " + jumlahTidakLulus);
console.log("Rata-rata : " + rataRata);