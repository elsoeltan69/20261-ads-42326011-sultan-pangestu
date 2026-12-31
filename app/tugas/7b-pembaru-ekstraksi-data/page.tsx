import perbaruiDanAmbil from "./nilai";

export default function Page() {
  const nilaiUjian: number[] = [75, 85, 92];
  console.log(perbaruiDanAmbil(nilaiUjian, 90));

  return <div>Tugas 7b — Cek hasil di Terminal</div>;
}