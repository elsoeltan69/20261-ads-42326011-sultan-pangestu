// 1. Statement function
export function hitungRataRata(nilai: number[]): number {
    let total = 0;
    for (const n of nilai) {
      total += n;
    }
    return nilai.length === 0 ? 0 : total / nilai.length;
  }
  
  // 2. Function expression
  export const cariNilaiTertinggi = function (nilai: number[]): number {
    let tertinggi = nilai[0];
    for (let i = 1; i < nilai.length; i++) {
      if (nilai[i] > tertinggi) {
        tertinggi = nilai[i];
      }
    }
    return tertinggi;
  };
  
  // 3. Arrow function
  export const hitungJumlahLulus = (
    nilai: number[],
    batasLulus: number
  ): number => {
    let jumlah = 0;
    for (const n of nilai) {
      if (n >= batasLulus) {
        jumlah++;
      }
    }
    return jumlah;
  };