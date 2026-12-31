export default function Page() {
    let hitung: number = 10;
  
    do {
      console.log(hitung);
      hitung = hitung - 1;
    } while (hitung >= 1);
  
    console.log("Mulai!");
  
    return <div>Tugas 1f — Cek hasil di Terminal</div>;
  }