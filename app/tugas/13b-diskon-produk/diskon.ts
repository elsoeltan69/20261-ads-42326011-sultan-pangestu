type ProdukHarga = { nama: string; harga: number };

const buatPenerapDiskon = (persen: number) => {
  return (produk: ProdukHarga): ProdukHarga => {
    const hargaAkhir = produk.harga - (produk.harga * persen) / 100;
    return { ...produk, harga: hargaAkhir };
  };
};

export default buatPenerapDiskon;