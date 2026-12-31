import type { Transaksi } from "./aturan-harga";

const jalankanPipeline = (
  transaksiAwal: Transaksi,
  ...tahapan: ((trx: Transaksi) => Transaksi)[]
): Transaksi => {
  let hasil = { ...transaksiAwal };
  for (const tahap of tahapan) {
    hasil = tahap(hasil);
  }
  return hasil;
};

export default jalankanPipeline;