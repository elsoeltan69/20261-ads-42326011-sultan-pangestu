export const gudang: { kode: string; nama: string; stok: number }[] = [];

export function tambahProduk(kode: string, nama: string, stok: number): void {
  gudang.push({ kode, nama, stok });
}

export function ubahStok(kode: string, perubahan: number): void {
  for (let i = 0; i < gudang.length; i++) {
    if (gudang[i].kode === kode) {
      const stokAkhir = gudang[i].stok + perubahan;
      if (stokAkhir >= 0) {
        gudang[i].stok = stokAkhir;
        console.log(`Stok ${gudang[i].nama} menjadi ${stokAkhir}.`);
      } else {
        console.log(
          `Ditolak: stok ${gudang[i].nama} tidak boleh negatif.`
        );
      }
      return;
    }
  }
  console.log(`Produk berkode ${kode} tidak ditemukan.`);
}

export function hapusProdukHabis(): void {
  for (let i = 0; i < gudang.length; i++) {
    if (gudang[i].stok === 0) {
      console.log(`Menghapus produk habis: ${gudang[i].nama}`);
      gudang.splice(i, 1);
      i--;
    }
  }
}