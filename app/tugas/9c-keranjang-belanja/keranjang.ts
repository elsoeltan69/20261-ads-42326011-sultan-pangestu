import apakahAda from "./pencarian";

export function hapusDuplikat(daftar: string[]): string[] {
  let hasil: string[] = [];
  for (const item of daftar) {
    if (!apakahAda(hasil, item)) {
      hasil = [...hasil, item];
    }
  }
  return hasil;
}

export function buatRingkasan(daftar: string[]): string {
  if (daftar.length === 0) {
    return "Keranjang kosong.";
  } else if (daftar.length === 1) {
    return `Item utama: ${daftar[0]}.`;
  } else if (daftar.length === 2) {
    const [item1, item2] = daftar;
    return `Item utama: ${item1} dan ${item2}.`;
  } else {
    const [item1, item2] = daftar;
    const sisa = daftar.length - 2;
    return `Item utama: ${item1}, ${item2}, dan ${sisa} item lainnya.`;
  }
}