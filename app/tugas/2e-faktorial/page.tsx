export default function Page() {
    const n: number = 4; // untuk n >= 1
    let hasilFaktorial: number = 1;
    let i: number = n;
    let deret: string = "";
  
    do {
      hasilFaktorial = hasilFaktorial * i;
      deret = deret + (i === 1 ? `${i}` : `${i} * `);
      i--;
    } while (i >= 1);
  
    console.log(`Faktorial ${n} => ${deret} = ${hasilFaktorial}.`);
  
    return <div>Tugas 2e — Cek hasil di Terminal</div>;
  }