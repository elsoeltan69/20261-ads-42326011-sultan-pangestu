import { formatProfil } from "./mahasiswa";

export default function Page() {
  const mhs1 = { nim: "123456789", nama: "Budi", ipk: 3.75 };
  const mhs2 = { nim: "987654321", nama: "Siti", ipk: 3.2 };

  console.log(formatProfil(mhs1));
  console.log(formatProfil(mhs2));

  return <div>Tugas 10a — Cek hasil di Terminal</div>;
}