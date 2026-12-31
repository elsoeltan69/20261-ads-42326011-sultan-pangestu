import telusuriDenah, { type SelGudang } from "./scaner-2d";

export type LaporanSel = SelGudang & { baris: number; kolom: number };

export function cariStokMenipis(
  denah: SelGudang[][],
  batasMinimal: number
): LaporanSel[] {
  const hasil: LaporanSel[] = [];
  telusuriDenah(denah, (sel, baris, kolom) => {
    if (sel.stok <= batasMinimal) {
      hasil.push({ ...sel, baris, kolom });
    }
  });
  return hasil;
}

export function pantauGudangBerkala(
  denah: SelGudang[][],
  batasMinimal: number,
  intervalMs: number,
  maksCek: number,
  onLaporan: (daftarMenipis: LaporanSel[], cekKe: number) => void
): void {
  let cekKe = 0;

  const id = setInterval(() => {
    cekKe++;
    const daftarMenipis = cariStokMenipis(denah, batasMinimal);
    onLaporan(daftarMenipis, cekKe);

    if (cekKe >= maksCek) {
      clearInterval(id);
      console.log("Pemantauan gudang selesai.");
    }
  }, intervalMs);
}