import {
    tambahBarang,
    ubahStok,
    bersihkanStokHabis,
    tampilkanStokGudang,
  } from "./gudang";
  
  export default function Page() {
    console.log("=== Tambah Barang ===");
    tambahBarang("Beras", 10);
    tambahBarang("Gula", 5);
    tambahBarang("Kopi", 3);
    tampilkanStokGudang();
  
    console.log("=== Kurangi Stok ===");
    ubahStok("Gula", -5); // jadi 0
    ubahStok("Kopi", -10); // ditolak
    tampilkanStokGudang();
  
    console.log("=== Bersihkan Stok Habis ===");
    bersihkanStokHabis();
    tampilkanStokGudang();
  
    return <div>Tugas 8c — Cek hasil di Terminal</div>;
  }