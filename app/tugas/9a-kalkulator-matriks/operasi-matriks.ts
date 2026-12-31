import { cekDimensiSama } from "./validasi-matriks";

export function jumlahkanMatriks(
  matriksA: number[][],
  matriksB: number[][]
): number[][] {
  if (!cekDimensiSama(matriksA, matriksB)) {
    console.log("Error: Dimensi matriks tidak sama!");
    return [];
  }

  const hasil: number[][] = [];
  for (let baris = 0; baris < matriksA.length; baris++) {
    const barisBaru: number[] = [];
    for (let kolom = 0; kolom < matriksA[baris].length; kolom++) {
      barisBaru.push(matriksA[baris][kolom] + matriksB[baris][kolom]);
    }
    hasil.push(barisBaru);
  }
  return hasil;
}

export function cetakMatriks(matriks: number[][]): void {
  console.log("[");
  for (const baris of matriks) {
    console.log(`  [${baris.join(", ")}]`);
  }
  console.log("]");
}