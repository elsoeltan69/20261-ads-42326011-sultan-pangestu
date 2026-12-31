export function ambilGenap(angka: number[]): number[] {
    const hasil: number[] = [];
    for (const n of angka) {
      if (n % 2 === 0) {
        hasil.push(n);
      }
    }
    return hasil;
  }
  
  export function ambilGanjil(angka: number[]): number[] {
    const hasil: number[] = [];
    for (const n of angka) {
      if (n % 2 !== 0) {
        hasil.push(n);
      }
    }
    return hasil;
  }