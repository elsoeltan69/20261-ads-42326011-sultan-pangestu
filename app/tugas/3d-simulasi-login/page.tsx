export default function Page() {
    const pinRahasia: string = "123456";
    const tebakan1: string = "111111";
    const tebakan2: string = "222222";
    const tebakan3: string = "123456"; // ganti salah semua untuk tes diblokir
  
    let jumlahPercobaan: number = 0;
    let aksesDiberikan: boolean = false;
  
    do {
      let pinTebakan: string = "";
  
      if (jumlahPercobaan === 0) {
        pinTebakan = tebakan1;
      } else if (jumlahPercobaan === 1) {
        pinTebakan = tebakan2;
      } else {
        pinTebakan = tebakan3;
      }
  
      jumlahPercobaan++;
  
      if (pinTebakan === pinRahasia) {
        aksesDiberikan = true;
        break;
      } else {
        console.log(`Percobaan ${jumlahPercobaan} salah.`);
      }
    } while (!aksesDiberikan && jumlahPercobaan < 3);
  
    if (aksesDiberikan) {
      console.log("Akses diberikan.");
    } else {
      console.log("Akses diblokir.");
    }
  
    return <div>Tugas 3d — Cek hasil di Terminal</div>;
  }