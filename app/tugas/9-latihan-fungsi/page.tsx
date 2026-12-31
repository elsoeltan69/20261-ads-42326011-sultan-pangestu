// 1. Statement function: angka 0-5 menjadi kata
function angkaKeKata(n: number): string {
    const kata = ["nol", "satu", "dua", "tiga", "empat", "lima"];
    return kata[n] ?? "Di luar rentang 0-5";
  }
  
  // 2. Function expression: hitung berapa kali dipanggil
  let totalPanggilan = 0;
  const hitungPanggilan = function (): void {
    totalPanggilan++;
    console.log(`Fungsi dipanggil sebanyak ${totalPanggilan} kali.`);
  };
  
  // 3. Arrow function: tanggal & waktu sekarang
  const tampilkanWaktu = (): void => {
    console.log("Waktu sekarang:", new Date().toLocaleString("id-ID"));
  };
  
  export default function Page() {
    console.log(angkaKeKata(1));
    hitungPanggilan();
    hitungPanggilan();
    tampilkanWaktu();
  
    return <div>Latihan Fungsi S9 — Cek hasil di Terminal</div>;
  }