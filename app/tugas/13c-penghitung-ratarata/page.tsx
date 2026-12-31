import { hitungRataRata as prosesNilai } from "./kalkulasi";

export default function Page() {
  console.log(prosesNilai("Siti", 70, 80, 84));
  console.log(prosesNilai("Budi", 80, 75, 90, 85, 70));
  console.log(prosesNilai("Ani"));

  return <div>Tugas 13c — Cek hasil di Terminal</div>;
}