import mulaiPanggilAntrean from "./antrean-klinik";

export default function Page() {
  const pasien = [
    { nomor: "1", nama: "Andri", poli: "Poli Umum" },
    { nomor: "2", nama: "Siti", poli: "Poli Gigi" },
    { nomor: "3", nama: "Raka", poli: "Poli Anak" },
  ];

  mulaiPanggilAntrean(
    pasien,
    1000,
    (p, sisa) => {
      console.log(
        `Memanggil pasien no. ${p.nomor}: ${p.nama} menuju ${p.poli}. (Sisa: ${sisa})`
      );
    },
    () => {
      console.log(
        `Seluruh pasien dalam antrean telah dipanggil. Jumlah pasien: ${pasien.length}.`
      );
    }
  );

  return <div>Tugas 14c — Cek hasil di Terminal (setiap 1 detik)</div>;
}