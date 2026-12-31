import { ambilGenap, ambilGanjil } from "./pemisah";

export default function Page() {
  const angkaAcak = [13, 4, 7, 20, 9, 12, 1, 8, 15];
  const genap = ambilGenap(angkaAcak);
  const ganjil = ambilGanjil(angkaAcak);
  const gabungan = [...genap, ...ganjil];

  console.log(gabungan.join(", "));

  return <div>Tugas 8b — Cek hasil di Terminal</div>;
}