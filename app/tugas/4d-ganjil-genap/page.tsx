import { cekGanjilGenap } from "./utilitas";

export default function Page() {
  const angka = 14;
  console.log(`Angka ${angka} merupakan bilangan ${cekGanjilGenap(angka)}.`);

  return <div>Tugas 4d — Cek hasil di Terminal</div>;
}