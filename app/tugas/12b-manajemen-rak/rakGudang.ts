import cekKoordinatValid from "./validasi";

type SelRak = { kode: string; isi: string; terisi: boolean };

const denahRak: SelRak[][] = [
  [
    { kode: "A1", isi: "", terisi: false },
    { kode: "A2", isi: "", terisi: false },
    { kode: "A3", isi: "", terisi: false },
  ],
  [
    { kode: "B1", isi: "", terisi: false },
    { kode: "B2", isi: "", terisi: false },
    { kode: "B3", isi: "", terisi: false },
  ],
];

export function simpanBarang(
  baris: number,
  kolom: number,
  namaBarang: string
): boolean {
  if (cekKoordinatValid(denahRak, baris, kolom) && !denahRak[baris][kolom].terisi) {
    denahRak[baris][kolom] = {
      ...denahRak[baris][kolom],
      isi: namaBarang,
      terisi: true,
    };
    console.log(
      `Disimpan: ${namaBarang} di [${baris}][${kolom}] (${denahRak[baris][kolom].kode})`
    );
    return true;
  } else {
    console.log(`Gagal simpan ${namaBarang} di [${baris}][${kolom}].`);
    return false;
  }
}

export function cariBarang(targetNama: string): string {
  let baris = 0;
  while (baris < denahRak.length) {
    let kolom = 0;
    while (kolom < denahRak[baris].length) {
      if (denahRak[baris][kolom].isi === targetNama) {
        return `Ditemukan di [${baris}][${kolom}] - Kode ${denahRak[baris][kolom].kode}`;
      }
      kolom++;
    }
    baris++;
  }
  return "Barang tidak ditemukan";
}

export function hitungSlotKosong(): number {
  let kosong = 0;
  for (const baris of denahRak) {
    for (const sel of baris) {
      if (sel.terisi === false) {
        kosong++;
      }
    }
  }
  return kosong;
}