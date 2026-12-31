const namaBarang: string[] = [];
const stokBarang: number[] = [];

export function tambahBarang(nama: string, stok: number): void {
  namaBarang.push(nama);
  stokBarang.push(stok);
}

export function ubahStok(nama: string, perubahan: number): void {
  for (let i = 0; i < namaBarang.length; i++) {
    if (namaBarang[i] === nama) {
      const stokAkhir = stokBarang[i] + perubahan;
      if (stokAkhir >= 0) {
        stokBarang[i] = stokAkhir;
        console.log(`Stok ${nama} diperbarui menjadi ${stokAkhir}.`);
      } else {
        console.log(`Gagal ubah stok ${nama}: stok tidak boleh kurang dari 0.`);
      }
      return;
    }
  }
  console.log(`Barang ${nama} tidak ditemukan.`);
}

export function bersihkanStokHabis(): void {
  for (let i = 0; i < stokBarang.length; i++) {
    if (stokBarang[i] === 0) {
      console.log(`Menghapus barang habis: ${namaBarang[i]}`);
      namaBarang.splice(i, 1);
      stokBarang.splice(i, 1);
      i--; // sesuaikan indeks agar elemen berikutnya tidak terlewati
    }
  }
}

export function tampilkanStokGudang(): void {
  if (namaBarang.length === 0) {
    console.log("Gudang kosong.");
    return;
  }
  for (let i = 0; i < namaBarang.length; i++) {
    console.log(`${i + 1}. ${namaBarang[i]}, jumlah stok ${stokBarang[i]}`);
  }
}