import { hapusDariAntrean } from "./antrean";

export default function Page() {
  const antrean = ["Andi", "Budi", "Citra", "Deni"];

  console.log("--- Hapus indeks valid (1) ---");
  const hasil1 = hapusDariAntrean(antrean, 1);
  hasil1.forEach((nama, idx) => console.log(`${idx + 1}. ${nama}.`));

  console.log("--- Hapus indeks tidak valid (10) ---");
  hapusDariAntrean(antrean, 10);

  return <div>Tugas 7d — Cek hasil di Terminal</div>;
}