import { tambahTugas } from "./tugas";

export default function Page() {
  const daftarTugas: string[] = ["Belajar TypeScript", "Setup Next.js"];

  tambahTugas(daftarTugas, "Mengerjakan Tugas 7a");
  const total = tambahTugas(daftarTugas, "Push ke GitHub");

  const tugasTerakhir = daftarTugas[daftarTugas.length - 1];
  const tugasLainnya = daftarTugas.slice(0, -1).join(", ");

  console.log(
    `Terdapat ${total} buah tugas terbaru, yaitu: ${tugasLainnya}, dan ${tugasTerakhir}.`
  );

  return <div>Tugas 7a — Cek hasil di Terminal</div>;
}