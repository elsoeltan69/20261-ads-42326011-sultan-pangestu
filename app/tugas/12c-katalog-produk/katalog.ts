import cariIndeksKode from "./pencarianproduk";

type ProdukKatalog = { kode: string; nama: string; stok: number };

export function gabungKatalog(
  katalogA: ProdukKatalog[],
  katalogB: ProdukKatalog[]
): ProdukKatalog[] {
  const gabungan = [...katalogA, ...katalogB];
  const hasil: ProdukKatalog[] = [];

  for (const item of gabungan) {
    const indeks = cariIndeksKode(hasil, item.kode);
    if (indeks === -1) {
      hasil.push({ ...item });
    } else {
      hasil[indeks] = {
        ...hasil[indeks],
        stok: hasil[indeks].stok + item.stok,
      };
    }
  }

  return hasil;
}

export function buatSorotan(katalog: ProdukKatalog[]): string {
  if (katalog.length === 0) {
    return "Katalog kosong.";
  } else if (katalog.length === 1) {
    const [pertama] = katalog;
    const { nama, ...detail } = pertama;
    void detail;
    return `Produk unggulan: ${nama}.`;
  } else {
    const [pertama, kedua] = katalog;
    const { nama: nama1, ...sisa1 } = pertama;
    const { nama: nama2, ...sisa2 } = kedua;
    void sisa1;
    void sisa2;
    const sisaProduk = katalog.length - 2;
    if (sisaProduk === 0) {
      return `Produk unggulan: ${nama1} dan ${nama2}.`;
    }
    return `Produk unggulan: ${nama1}, ${nama2}, dan ${sisaProduk} produk lainnya.`;
  }
}