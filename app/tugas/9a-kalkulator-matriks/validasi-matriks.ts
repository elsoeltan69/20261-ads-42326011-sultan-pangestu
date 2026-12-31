export function cekDimensiSama(
    matriksA: number[][],
    matriksB: number[][]
  ): boolean {
    if (matriksA.length !== matriksB.length) {
      return false;
    }
  
    for (let i = 0; i < matriksA.length; i++) {
      if (matriksA[i].length !== matriksB[i].length) {
        return false;
      }
    }
  
    return true;
  }