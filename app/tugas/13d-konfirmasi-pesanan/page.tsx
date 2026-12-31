import { prosesPesanan } from "./pesanan";

export default function Page() {
  const pesanan = { id: "ORD-101", menu: "Kopi Gula Aren" };

  prosesPesanan(pesanan, 2000, (pesan) => {
    console.log(pesan);
  });

  return <div>Tugas 13d — Cek hasil di Terminal (tunggu 2 detik)</div>;
}