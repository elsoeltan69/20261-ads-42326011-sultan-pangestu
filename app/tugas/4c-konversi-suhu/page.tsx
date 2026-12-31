import { konversiCelciusKeFahrenheit as ubahSuhu } from "./suhu";

export default function Page() {
  const suhuCelcius = 25;
  const suhuFahrenheit = ubahSuhu(suhuCelcius);

  console.log(
    `Suhu ${suhuCelcius} Celcius setara dengan ${suhuFahrenheit} Fahrenheit.`
  );

  return <div>Tugas 4c — Cek hasil di Terminal</div>;
}