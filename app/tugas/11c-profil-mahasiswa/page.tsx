import {
    gudang,
    tambahProduk,
    ubahStok,
    hapusProdukHabis,
  } from "./inventaris";
  
  export default function Page() {
    tambahProduk("P01", "Sabun", 5);
    tambahProduk("P02", "Shampo", 3);
    tambahProduk("P03", "Pasta Gigi", 2);
    console.log("Awal:", [...gudang]);
  
    ubahStok("P02", -3); // jadi 0
    ubahStok("P03", -5); // ditolak karena negatif
  
    hapusProdukHabis();
    console.log("Setelah dibersihkan:", gudang);
  
    return <div>Tugas 11c — Cek hasil di Terminal</div>;
  }