import { simpanBarang, cariBarang, hitungSlotKosong } from "./rakGudang";

export default function Page() {
  simpanBarang(0, 2, "Router");
  simpanBarang(1, 0, "Kabel UTP");
  simpanBarang(0, 2, "Switch"); // gagal: sudah terisi
  simpanBarang(4, 1, "Monitor"); // gagal: di luar batas

  console.log(cariBarang("Router"));
  console.log(cariBarang("Laptop"));
  console.log(`Slot kosong tersisa: ${hitungSlotKosong()}`);

  return <div>Tugas 12b — Cek hasil di Terminal</div>;
}