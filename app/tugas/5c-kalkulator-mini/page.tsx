import {
    tambah as penjumlahan,
    kurang,
    kali,
    bagi as pembagian,
  } from "./kalkulator";
  
  export default function Page() {
    console.log("10 + 5 =", penjumlahan(10, 5));
    console.log("10 - 5 =", kurang(10, 5));
    console.log("10 * 5 =", kali(10, 5));
    console.log("10 / 2 =", pembagian(10, 2));
    console.log("10 / 0 =", pembagian(10, 0));
  
    return <div>Tugas 5c — Cek hasil di Terminal</div>;
  }