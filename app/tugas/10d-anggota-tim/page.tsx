import { tambahAnggota } from "./tim";

export default function Page() {
  const tim = [
    { nama: "Yusuf", peran: "Ketua" },
    { nama: "Budi", peran: "Sekretaris" },
  ];

  const total = tambahAnggota(tim, { nama: "Aris", peran: "Bendahara" });
  console.log(`Daftar ${total} anggota tim:`);

  let no = 1;
  for (const anggota of tim) {
    console.log(`${no}. ${anggota.nama} - ${anggota.peran}`);
    no++;
  }

  return <div>Tugas 10d — Cek hasil di Terminal</div>;
}