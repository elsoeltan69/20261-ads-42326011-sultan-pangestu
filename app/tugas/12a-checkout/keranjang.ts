import { hitungSubtotal, hitungDiskon } from "./kalkulasi";

type Item = { nama: string; harga: number; qty: number };
type Pesanan = {
  idPesanan: string;
  pelanggan: { nama: string; isMember: boolean };
  items: Item[];
};

export function tambahItem(pesanan: Pesanan, itemBaru: Item): Pesanan {
  return {
    ...pesanan,
    items: [...pesanan.items, itemBaru],
  };
}

export function buatStruk(pesanan: Pesanan) {
  const { idPesanan, pelanggan } = pesanan;
  let totalAwal = 0;

  for (const item of pesanan.items) {
    totalAwal += hitungSubtotal(item);
  }

  const diskon = hitungDiskon(totalAwal, pelanggan.isMember);
  const totalBayar = totalAwal - diskon;

  return {
    idPesanan,
    namaPelanggan: pelanggan.nama,
    totalAwal,
    diskon,
    totalBayar,
  };
}