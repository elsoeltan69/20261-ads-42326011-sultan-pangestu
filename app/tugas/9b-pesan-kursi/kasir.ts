import { tampilkanDenah, pesanKursi, hitungSisaKursi } from "./bioskop";

export function jalankanSimulasiKasir(): void {
  pesanKursi(0, 0);
  pesanKursi(0, 2);
  pesanKursi(1, 1);
  pesanKursi(0, 0); // gagal: sudah terisi "X"
  pesanKursi(5, 1); // gagal: di luar batas

  console.log("Denah akhir:");
  tampilkanDenah();
  console.log(`Sisa kursi tersedia: ${hitungSisaKursi()}`);
}