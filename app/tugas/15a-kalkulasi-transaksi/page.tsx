import {
    buatAturanDiskonMember as buatDiskon,
    buatAturanPajak,
    type Transaksi,
  } from "./aturan-harga";
  import jalankanPipeline from "./pipeline";
  
  export default function Page() {
    const trxMember: Transaksi = {
      id: "TRX-01",
      pelanggan: { nama: "Rina", isMember: true },
      total: 200000,
    };
    const trxNonMember: Transaksi = {
      id: "TRX-02",
      pelanggan: { nama: "Bima", isMember: false },
      total: 200000,
    };
  
    const diskonMember = buatDiskon(10);
    const pajak = buatAturanPajak(11);
    const biayaLayanan = (trx: Transaksi): Transaksi => ({
      ...trx,
      total: trx.total + 2500,
    });
  
    const akhirMember = jalankanPipeline(trxMember, diskonMember, pajak, biayaLayanan);
    const akhirNonMember = jalankanPipeline(
      trxNonMember,
      diskonMember,
      pajak,
      biayaLayanan
    );
  
    console.log("Awal Member:", trxMember);
    console.log("Akhir Member:", akhirMember);
    console.log("Awal Non-Member:", trxNonMember);
    console.log("Akhir Non-Member:", akhirNonMember);
  
    return <div>Tugas 15a — Cek hasil di Terminal</div>;
  }