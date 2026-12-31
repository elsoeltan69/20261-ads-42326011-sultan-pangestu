export default function Page() {
    const tahun: number = 2024;
    let status: string;
  
    if (tahun % 400 === 0 || (tahun % 4 === 0 && tahun % 100 !== 0)) {
      status = "merupakan";
    } else {
      status = "bukan";
    }
  
    console.log(`Tahun ${tahun} ${status} tahun kabisat.`);
  
    return <div>Tugas 2c — Cek hasil di Terminal</div>;
  }