export default function Page() {
    const a: number = 12;
    const b: number = 27;
    const c: number = 19;
    let terbesar: number;
  
    if (a >= b && a >= c) {
      terbesar = a;
    } else if (b >= a && b >= c) {
      terbesar = b;
    } else {
      terbesar = c;
    }
  
    console.log(
      `Dari angka ${a}, ${b}, dan ${c}, yang paling besar angka ${terbesar}.`
    );
  
    return <div>Tugas 2a — Cek hasil di Terminal</div>;
  }