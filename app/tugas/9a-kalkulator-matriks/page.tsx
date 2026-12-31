import { jumlahkanMatriks, cetakMatriks } from "./operasi-matriks";

export default function Page() {
  const matriksA = [
    [10, 4, 50],
    [2, 20, 30],
  ];
  const matriksB = [
    [9, 5, 50],
    [3, 27, 23],
  ];
  const matriksC = [
    [1, 2],
    [3, 4],
  ];

  console.log("=== Skenario 1: Dimensi Sama (2x3) ===");
  const hasilSama = jumlahkanMatriks(matriksA, matriksB);
  cetakMatriks(hasilSama);

  console.log("=== Skenario 2: Dimensi Berbeda ===");
  const hasilBeda = jumlahkanMatriks(matriksA, matriksC);
  cetakMatriks(hasilBeda);

  return <div>Tugas 9a — Cek hasil di Terminal</div>;
}