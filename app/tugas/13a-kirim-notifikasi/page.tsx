import { kirimNotifikasi } from "./notif";

export default function Page() {
  const pelanggan = { nama: "Yusuf", email: "yusuf@contoh.com" };

  kirimNotifikasi(
    pelanggan,
    (nama) => `Selamat datang, ${nama}! Terima kasih telah mendaftar.`
  );
  kirimNotifikasi(
    pelanggan,
    (nama) => `Halo ${nama}, tagihan bulan ini akan jatuh tempo besok.`
  );

  return <div>Tugas 13a — Cek hasil di Terminal</div>;
}