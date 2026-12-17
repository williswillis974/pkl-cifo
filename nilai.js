const nilai = [85,60,90,75,40,100];

for (let i = 0; i < nilai.length; i++) {
  console.log("Nilai : " + nilai[i]);

  if (nilai[i] >= 75) {
    console.log("Status : Lulus");
  } else {
    console.log("Status : Tidak Lulus");
  }

  console.log("----------");
}