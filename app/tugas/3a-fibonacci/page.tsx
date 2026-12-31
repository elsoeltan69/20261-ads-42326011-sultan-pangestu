export default function Page() {
    let sebelumnya: number = 0;
    let sekarang: number = 1;
    let sementara: number = 0;
    let i: number = 1;
    let hasil: string = "";
  
    while (i <= 10) {
      hasil = hasil + (i === 10 ? `${sebelumnya}.` : `${sebelumnya}, `);
  
      sementara = sebelumnya + sekarang;
      sebelumnya = sekarang;
      sekarang = sementara;
  
      i++;
    }
  
    console.log(`Deret Fibonacci => ${hasil}`);
  
    return <div>Tugas 3a — Cek hasil di Terminal</div>;
  }