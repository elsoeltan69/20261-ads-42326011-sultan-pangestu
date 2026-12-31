export default function Page() {
    const angkaUji: number = 17;
    let isPrima: boolean = angkaUji > 1;
    let i: number = 2;
  
    while (i < angkaUji) {
      if (angkaUji % i === 0) {
        isPrima = false;
        break;
      }
      i++;
    }
  
    const status = isPrima ? "merupakan" : "bukan";
    console.log(`Angka ${angkaUji} ${status} bilangan prima.`);
  
    return <div>Tugas 3b — Cek hasil di Terminal</div>;
  }