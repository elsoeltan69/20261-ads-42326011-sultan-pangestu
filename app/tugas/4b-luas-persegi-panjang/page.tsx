import { hitungLuas } from "./geometri";

export default function Page() {
  const panjang = 8;
  const lebar = 5;
  const luas = hitungLuas(panjang, lebar);

  console.log(
    `Luas persegi panjang dengan panjang ${panjang} dan lebar ${lebar} adalah ${luas}.`
  );

  return <div>Tugas 4b — Cek hasil di Terminal</div>;
}