export default function Page() {
    const tinggiSegitiga: number = 5;
    let baris: number = 1;
  
    while (baris <= tinggiSegitiga) {
      let kolom: number = 1;
      let bintang: string = "";
  
      while (kolom <= baris) {
        bintang = bintang + "*";
        kolom++;
      }
  
      console.log(bintang);
      baris++;
    }
  
    return <div>Tugas 3c — Cek hasil di Terminal</div>;
  }