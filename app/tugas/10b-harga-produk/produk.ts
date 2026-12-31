type Produk = { nama: string; harga: number; stok: number };

const ubahHarga = (produk: Produk, hargaBaru: number): Produk => {
  return { ...produk, harga: hargaBaru };
};

export default ubahHarga;