import { pantauGudangBerkala } from "./gudang-service";
import type { SelGudang } from "./scaner-2d";

export default function Page() {
  const hurufBaris = ["A", "B", "C", "D", "E"];
  const denah: SelGudang[][] = [];

  for (let b = 0; b < 5; b++) {
    const baris: SelGudang[] = [];
    for (let k = 0; k < 10; k++) {
      baris.push({
        kode: `${hurufBaris[b]}${k + 1}`,
        barang: "Item Standar",
        stok: 20,
      });
    }
    denah.push(baris);
  }

  denah[0][2] = { kode: "A3", barang: "Switch", stok: 8 };
  denah[1][0] = { kode: "B1", barang: "Mouse", stok: 3 };

  pantauGudangBerkala(denah, 5, 1000, 3, (daftarMenipis, cekKe) => {
    console.log(`Laporan Pengecekan ke-${cekKe}`);
    for (const item of daftarMenipis) {
      console.log(
        `[${item.baris}][${item.kolom}] ${item.kode} ${item.barang} (Sisa stok: ${item.stok})`
      );
    }

    if (cekKe === 1) {
      denah[0][2].stok = 1;
      console.log("Ubah stok Switch menjadi 1");
    }
  });

  return <div>Tugas 15b — Cek hasil di Terminal (3 kali setiap 1 detik)</div>;
}