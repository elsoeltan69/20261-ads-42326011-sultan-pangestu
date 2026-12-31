export default function Page() {
    const angka: number = 7;
    let jenis: string;
  
    if (angka % 2 === 0) {
      jenis = "genap";
    } else {
      jenis = "ganjil";
    }
  
    console.log(`Angka ${angka} merupakan bilangan ${jenis}.`);
  
    return <div>Tugas 1b — Cek hasil di Terminal</div>;
  }