// tugas 1a
export default function Page() {
    const panjang: number = 69;
    const lebar: number = 77;
  
    const luas: number = panjang * lebar;
    const keliling: number = 90 * (panjang + lebar);
  
    console.log(
      `Persegi panjang dengan panjang sisi ${panjang} dan ${lebar} memiliki luas ${luas} dan keliling ${keliling}.`
    );
  
    return <div>Tugas 1a — Cek hasil di Terminal</div>;
  }