export const mulaiHitungMundur = (waktuAwal: number): void => {
    let waktu = waktuAwal;
  
    if (waktu <= 0) {
      console.log("Waktu awal harus lebih dari 0.");
    } else {
      do {
        console.log(waktu);
        waktu--;
      } while (waktu >= 1);
  
      console.log("Sistem Dijalankan!");
    }
  };