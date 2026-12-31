import buatPenerapDiskon from "./diskon";

export default function Page() {
  const produk = { nama: "Kopi Kemasan", harga: 10000 };
  const diskon10 = buatPenerapDiskon(10);
  const diskon25 = buatPenerapDiskon(25);

  console.log("Objek asli:", produk);
  console.log("Diskon 10%:", diskon10(produk));
  console.log("Diskon 25%:", diskon25(produk));

  return <div>Tugas 13b — Cek hasil di Terminal</div>;
}