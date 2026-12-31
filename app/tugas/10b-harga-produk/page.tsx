import ubahHarga from "./produk";

export default function Page() {
  const produkAsli = { nama: "PP 1 kg / 100 lbr", harga: 5500, stok: 100 };
  const produkBaru = ubahHarga(produkAsli, 6500);

  console.log("Objek asli:", produkAsli);
  console.log("Objek baru:", produkBaru);

  return <div>Tugas 10b — Cek hasil di Terminal</div>;
}