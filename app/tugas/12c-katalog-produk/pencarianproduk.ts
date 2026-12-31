type ProdukKatalog = { kode: string; nama: string; stok: number };

const cariIndeksKode = (
  katalog: ProdukKatalog[],
  kodeTarget: string
): number => {
  let i = 0;
  while (i < katalog.length) {
    if (katalog[i].kode === kodeTarget) {
      return i;
    }
    i++;
  }
  return -1;
};

export default cariIndeksKode;