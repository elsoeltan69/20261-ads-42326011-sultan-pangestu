import { gabungKatalog as satukanKatalog, buatSorotan } from "./katalog";

export default function Page() {
  const katalogA = [
    { kode: "K1", nama: "Laptop", stok: 5 },
    { kode: "K2", nama: "Mouse", stok: 10 },
    { kode: "K3", nama: "Keyboard", stok: 4 },
  ];
  const katalogB = [
    { kode: "K2", nama: "Mouse", stok: 7 },
    { kode: "K4", nama: "Monitor", stok: 3 },
    { kode: "K5", nama: "Headset", stok: 6 },
  ];

  const hasil = satukanKatalog(katalogA, katalogB);
  console.log("Katalog hasil akumulasi:", hasil);
  console.log(buatSorotan(hasil));

  return <div>Tugas 12c — Cek hasil di Terminal</div>;
}