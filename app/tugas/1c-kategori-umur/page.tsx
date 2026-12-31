export default function Page() {
    const umur: number = 16;
    let kategori: string;
  
    if (umur < 12) {
      kategori = "anak-anak";
    } else if (umur <= 17) {
      kategori = "remaja";
    } else {
      kategori = "dewasa";
    }
  
    console.log(`Umur ${umur} tahun masuk dalam kategori ${kategori}.`);
  
    return <div>Tugas 1c — Cek hasil di Terminal</div>;
  }