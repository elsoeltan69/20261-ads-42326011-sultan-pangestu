export default function Page() {
    const batasAkhir: number = 5;
    let total: number = 0;
    let i: number = 1;
    let deret: string = "";
  
    while (i <= batasAkhir) {
      total = total + i;
      deret = deret + (i === batasAkhir ? `${i}` : `${i} + `);
      i++;
    }
  
    console.log(`Sum of ${batasAkhir} => ${deret} = ${total}.`);
  
    return <div>Tugas 2b — Cek hasil di Terminal</div>;
  }