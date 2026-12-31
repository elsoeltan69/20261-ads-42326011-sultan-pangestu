type Anggota = { nama: string; peran: string };

export function tambahAnggota(daftar: Anggota[], anggotaBaru: Anggota): number {
  daftar.push(anggotaBaru);
  return daftar.length;
}