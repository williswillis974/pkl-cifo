const student = {
    nama: "WILLIS",
    umur: 18,
    jurusan: "RPL 1",
    sudahLulus: false,
    hobi: ["Gaming", "srcol tik tok", "Rebahan"]
};

console.log("Nama        : " + student.nama);
console.log("Umur        : " + student.umur);
console.log("Jurusan     : " + student.jurusan);

console.log("Status Lulus: " + (student.sudahLulus ? "Sudah" : "Belum"));

console.log("Hobi:");

for (let i = 0; i < student.hobi.length; i++) {
    console.log((i + 1) + ". " + student.hobi[i]);
}