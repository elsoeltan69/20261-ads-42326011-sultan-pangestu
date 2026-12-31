import {
    hitungTotalOmzet as totalOmzet,
    cariTransaksiTerbesar,
    hitungTransaksiGrosir,
  } from "./penjualan";
  
  export default function Page() {
    const transaksi = [
      { produk: "KRESEK 15 DOP", harga: 4500, kuantitas: 10 },
      { produk: "CUP 16OZ NATURAL", harga: 12000, kuantitas: 5 },
      { produk: "MARGARIN 250 GR", harga: 6000, kuantitas: 2 },
      { produk: "SENDOK BEBEK", harga: 3500, kuantitas: 1 },
    ];
  
    for (const item of transaksi) {
      const sub = item.harga * item.kuantitas;
      console.log(
        `${item.produk} | ${item.kuantitas} x ${item.harga} = ${sub}`
      );
    }
  
    const terbesar = cariTransaksiTerbesar(transaksi);
    console.log(`TOTAL: ${totalOmzet(transaksi)}`);
    console.log(`TRANSAKSI TERBESAR: ${terbesar.produk}`);
    console.log(`JUMLAH TRANSAKSI GROSIR (>=5): ${hitungTransaksiGrosir(transaksi)}`);
  
    return <div>Tugas 11a — Cek hasil di Terminal</div>;
  }