// 1. Statement function
export function tambah(a: number, b: number): number {
    return a + b;
  }
  
  // 2. Function expression
  export const kurang = function (a: number, b: number): number {
    return a - b;
  };
  
  // 3. Arrow function
  export const kali = (a: number, b: number): number => a * b;
  
  // 4. Arrow function dengan validasi pembagi 0
  export const bagi = (a: number, b: number): number | string => {
    if (b === 0) {
      return "Error: Tidak bisa dibagi dengan 0";
    } else {
      return a / b;
    }
  };