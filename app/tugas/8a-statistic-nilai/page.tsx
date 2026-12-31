import {
    hitungRataRata as cariRataRata,
    cariNilaiTertinggi,
    hitungJumlahLulus,
  } from "./statistik";
  
  export default function Page() {
    const daftarNilai = [72, 85, 60, 90, 78, 55];
    const batasLulus = 70;
  
    const rataRata = cariRataRata(daftarNilai);
    const tertinggi = cariNilaiTertinggi(daftarNilai);
    const jumlahLulus = hitungJumlahLulus(daftarNilai, batasLulus);
  
    console.log(`Rata-rata nilai: ${rataRata.toFixed(2)}`);
    console.log(`Nilai tertinggi: ${tertinggi}`);
    console.log(
      `Jumlah mahasiswa lulus: ${jumlahLulus} dari ${daftarNilai.length} mahasiswa.`
    );
  
    return <div>Tugas 8a — Cek hasil di Terminal</div>;
  }