import { hitungFaktorial } from "./mtk";

export default function Page() {
  const x = 4;
  const hasil = hitungFaktorial(x);

  let deret = "";
  let i = x;
  while (i >= 1) {
    deret = deret + (i === 1 ? `${i}` : `${i} * `);
    i--;
  }

  console.log(`Faktorial ${x}! => ${deret} = ${hasil}`);

  return <div>Tugas 5a — Cek hasil di Terminal</div>;
}