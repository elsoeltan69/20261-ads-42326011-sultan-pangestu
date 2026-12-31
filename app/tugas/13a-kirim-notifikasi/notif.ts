export function kirimNotifikasi(
    pelanggan: { nama: string; email: string },
    formatPesan: (nama: string) => string
  ): void {
    const { nama, email } = pelanggan;
    const pesan = formatPesan(nama);
    console.log(`[Ke: ${email}] ${pesan}`);
  }