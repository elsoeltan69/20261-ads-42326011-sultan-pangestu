export default function Page() {
    const suhuCelcius: number = 30;
    const suhuFahrenheit: number = (suhuCelcius * 9) / 5 + 32;
  
    console.log(
      `Suhu ${suhuCelcius} Celcius setara dengan ${suhuFahrenheit} Fahrenheit.`
    );
  
    return <div>Tugas 1d — Cek hasil di Terminal</div>;
  }