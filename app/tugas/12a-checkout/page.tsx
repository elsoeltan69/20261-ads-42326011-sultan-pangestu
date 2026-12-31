import { tambahItem, buatStruk as cetakStruk } from "./keranjang";

export default function Page() {
  const pesananAwal = {
    idPesanan: "ORD-001",
    pelanggan: { nama: "Rina", isMember: true },
    items: [{ nama: "Baju", harga: 100000, qty: 1 }],
  };

  const pesanan2 = tambahItem(pesananAwal, {
    nama: "Celana",
    harga: 120000,
    qty: 1,
  });
  const pesananAkhir = tambahItem(pesanan2, {
    nama: "Topi",
    harga: 30000,
    qty: 1,
  });

  console.log("Jumlah item awal (tidak berubah):", pesananAwal.items.length);
  console.log("Struk akhir:", cetakStruk(pesananAkhir));

  return <div>Tugas 12a — Cek hasil di Terminal</div>;
}