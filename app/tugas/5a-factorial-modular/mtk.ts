export const hitungFaktorial = (angka: number): number => {
    let hasil = 1;
    let i = angka;
  
    while (i >= 1) {
      hasil = hasil * i;
      i--;
    }
  
    return hasil;
  };