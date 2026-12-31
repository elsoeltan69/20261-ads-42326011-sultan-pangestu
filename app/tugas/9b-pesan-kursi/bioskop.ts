const kursi: string[][] = [
    ["O", "O", "O", "O"],
    ["O", "O", "O", "O"],
    ["O", "O", "O", "O"],
  ];
  
  export function tampilkanDenah(): void {
    console.log("[");
    for (let i = 0; i < kursi.length; i++) {
      let barisTeks = "";
      for (let j = 0; j < kursi[i].length; j++) {
        barisTeks += j === kursi[i].length - 1 ? kursi[i][j] : `${kursi[i][j]}, `;
      }
      console.log(`  [${barisTeks}]`);
    }
    console.log("]");
  }
  
  export function pesanKursi(baris: number, kolom: number): boolean {
    const valid =
      baris >= 0 &&
      baris < kursi.length &&
      kolom >= 0 &&
      kolom < kursi[baris].length;
  
    if (valid && kursi[baris][kolom] === "O") {
      kursi[baris][kolom] = "X";
      console.log(`Berhasil memesan kursi [${baris}][${kolom}].`);
      return true;
    } else {
      console.log(`Gagal memesan kursi [${baris}][${kolom}].`);
      return false;
    }
  }
  
  export function hitungSisaKursi(): number {
    let sisa = 0;
    for (const baris of kursi) {
      for (const status of baris) {
        if (status === "O") {
          sisa++;
        }
      }
    }
    return sisa;
  }