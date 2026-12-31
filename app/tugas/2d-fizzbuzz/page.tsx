export default function Page() {
    let i: number = 1;
    let hasil: string = "";
  
    while (i <= 20) {
      let label: string;
  
      if (i % 3 === 0 && i % 5 === 0) {
        label = `${i}(FizzBuzz)`;
      } else if (i % 3 === 0) {
        label = `${i}(Fizz)`;
      } else if (i % 5 === 0) {
        label = `${i}(Buzz)`;
      } else {
        label = `${i}`;
      }
  
      hasil = hasil + (i === 20 ? `${label}.` : `${label}, `);
      i++;
    }
  
    console.log(hasil);
  
    return <div>Tugas 2d — Cek hasil di Terminal</div>;
  }