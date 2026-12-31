import { cekPrima } from "./prima";

export const cetakDeretPrima = (batas: number): void => {
  let i = 2;
  let hasil = "";

  while (i < batas) {
    if (cekPrima(i)) {
      hasil = hasil === "" ? `${i}` : `${hasil}, ${i}`;
    }
    i++;
  }

  console.log(`Deret bilangan prima kurang dari ${batas}: ${hasil}.`);
};