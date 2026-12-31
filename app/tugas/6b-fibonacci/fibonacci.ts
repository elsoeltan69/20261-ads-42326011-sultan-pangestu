const cetakFibonacci = (jumlahSuku: number): void => {
    let previous = 0;
    let current = 1;
    let temp = 0;
    let i = 1;
    let hasil = "";
  
    while (i <= jumlahSuku) {
      hasil = hasil + (i === jumlahSuku ? `${previous}` : `${previous}, `);
  
      temp = previous + current;
      previous = current;
      current = temp;
  
      i++;
    }
  
    console.log(`Deret Fibonacci: ${hasil}.`);
  };
  
  export default cetakFibonacci;
  