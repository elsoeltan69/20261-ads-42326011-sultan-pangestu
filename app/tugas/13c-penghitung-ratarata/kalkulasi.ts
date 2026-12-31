export const hitungRataRata = function (
    namaMhs: string,
    ...nilai: number[]
  ): { nama: string; jumlahNilai: number; rataRata: number } {
    const jumlahNilai = nilai.length;
    let rataRata = 0;
  
    if (jumlahNilai === 0) {
      rataRata = 0;
    } else {
      let total = 0;
      for (const n of nilai) {
        total += n;
      }
      rataRata = total / jumlahNilai;
    }
  
    return { nama: namaMhs, jumlahNilai, rataRata };
  };