export type SelGudang = { kode: string; barang: string; stok: number };

const telusuriDenah = (
  denah: SelGudang[][],
  aksi: (sel: SelGudang, baris: number, kolom: number) => void
): void => {
  let baris = 0;
  while (baris < denah.length) {
    let kolom = 0;
    while (kolom < denah[baris].length) {
      aksi(denah[baris][kolom], baris, kolom);
      kolom++;
    }
    baris++;
  }
};

export default telusuriDenah;