type ItemKatalog = { nama: string; kategori: string; harga: number };

export function saringProduk(
  daftar: ItemKatalog[],
  kriteria: (item: ItemKatalog) => boolean
): ItemKatalog[] {
  const hasil: ItemKatalog[] = [];
  for (const item of daftar) {
    if (kriteria(item)) {
      hasil.push(item);
    }
  }
  return hasil;
}

export function ubahSemuaProduk(
  daftar: ItemKatalog[],
  pengubah: (item: ItemKatalog) => ItemKatalog
): ItemKatalog[] {
  const hasil: ItemKatalog[] = [];
  for (const item of daftar) {
    hasil.push(pengubah(item));
  }
  return hasil;
}