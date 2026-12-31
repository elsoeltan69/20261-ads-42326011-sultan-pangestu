import { hapusDuplikat as bersihkanDuplikat, buatRingkasan } from "./keranjang";

export function jalankanCheckout(): void {
  const keranjangA = ["Buku", "Pena", "Penggaris"];
  const keranjangB = ["Pena", "Tas", "Penghapus", "Buku", "Spidol"];

  const gabungan = [...keranjangA, ...keranjangB];
  const unik = bersihkanDuplikat(gabungan);

  console.log("Daftar unik:", unik);
  console.log(buatRingkasan(unik));
}