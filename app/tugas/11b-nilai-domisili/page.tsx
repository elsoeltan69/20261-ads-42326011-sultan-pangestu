import { hitungRataRataNilai, saringMahasiswaLuarKota } from "./akademik";

export default function Page() {
  const daftarMhs = [
    {
      nama: "Andi",
      alamat: { kota: "Tegal", kodePos: "52111" },
      nilai: [86, 90, 88],
    },
    {
      nama: "Budi",
      alamat: { kota: "Brebes", kodePos: "52276" },
      nilai: [80, 86, 83],
    },
    {
      nama: "Anwar",
      alamat: { kota: "Purwokerto", kodePos: "53111" },
      nilai: [72, 78, 75],
    },
    {
      nama: "Susi",
      alamat: { kota: "Brebes", kodePos: "52276" },
      nilai: [76, 80, 78],
    },
  ];

  for (const mhs of daftarMhs) {
    console.log(`${mhs.nama} - Nilai Rata-Rata: ${hitungRataRataNilai(mhs)}`);
  }

  const luarKota = saringMahasiswaLuarKota(daftarMhs, "Brebes");
  console.log(
    `Mahasiswa luar kota: ${luarKota.map((m) => m.nama).join(", ")}`
  );

  return <div>Tugas 11b — Cek hasil di Terminal</div>;
}