import {
    saringProduk as filterKatalog,
    ubahSemuaProduk,
  } from "./katalog-utils";
  
  export default function Page() {
    const katalog = [
      { nama: "Mouse", kategori: "Elektronik", harga: 150000 },
      { nama: "Keyboard", kategori: "Elektronik", harga: 350000 },
      { nama: "Buku Tulis", kategori: "ATK", harga: 12000 },
      { nama: "Pulpen", kategori: "ATK", harga: 5000 },
    ];
  
    const elektronik = filterKatalog(
      katalog,
      (item) => item.kategori === "Elektronik"
    );
    const elektronikPromo = ubahSemuaProduk(elektronik, (item) => ({
      ...item,
      harga: item.harga * 0.9,
    }));
  
    console.log("Katalog Asli:", katalog);
    console.log("Hasil Saringan:", elektronik);
    console.log("Setelah Promo:", elektronikPromo);
  
    return <div>Tugas 14a — Cek hasil di Terminal</div>;
  }