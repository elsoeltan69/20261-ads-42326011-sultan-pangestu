import { gabungProfil as buatProfilAman } from "./pengguna";

export default function Page() {
  const akun = { id: 111, username: "yudhis96", password: "rahasiaBanget" };
  const kontak = { email: "cakep@gmail.com", kota: "Bumiayu" };

  console.log(buatProfilAman(akun, kontak));

  return <div>Tugas 10c — Cek hasil di Terminal</div>;
}