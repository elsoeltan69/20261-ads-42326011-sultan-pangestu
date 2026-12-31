import { buatDebounce as bikinDebounce } from "./waktu-utils";
import jalankanTugasBerurutan from "./task-runner";

export default function Page() {
  // Simulasi 1: Debounce (hanya "typescript" yang tereksekusi)
  const cari = bikinDebounce((kataKunci) => {
    console.log(`[PENCARIAN DIEKSEKUSI] Kata kunci: ${kataKunci}`);
  }, 500);

  cari("t");
  cari("type");
  cari("typescript");

  // Simulasi 2: Eksekusi tugas berurutan
  jalankanTugasBerurutan(
    (totalMs) => {
      console.log(`Semua tugas rampung dalam total waktu: ${totalMs}ms`);
    },
    { id: 1, nama: "Validasi Data", durasiMs: 1000 },
    { id: 2, nama: "Kompresi Berkas", durasiMs: 1500 },
    { id: 3, nama: "Kirim Laporan", durasiMs: 800 }
  );

  return <div>Tugas 15c — Cek hasil di Terminal</div>;
}