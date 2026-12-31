import { gabungBelanja as satukanDaftar } from "./belanja";

export default function Page() {
  const belanjaDapur = ["Beras", "Minyak Goreng"];
  const belanjaMandi = ["Sabun", "Sampo"];

  const hasilGabung = satukanDaftar(belanjaDapur, belanjaMandi);
  let nomor = 1;

  for (const item of hasilGabung) {
    console.log(`${nomor}. ${item}.`);
    nomor++;
  }

  return <div>Tugas 7c — Cek hasil di Terminal</div>;
}