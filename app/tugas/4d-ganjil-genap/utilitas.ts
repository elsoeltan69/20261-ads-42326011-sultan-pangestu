export const cekGanjilGenap = (angka: number): string => {
    if (angka % 2 === 0) {
      return "Genap";
    } else {
      return "Ganjil";
    }
  };