export function prosesPesanan(
    pesanan: { id: string; menu: string },
    jedaMs: number,
    saatSelesai: (pesan: string) => void
  ): void {
    console.log(`Memproses pesanan ${pesanan.id}...`);
  
    setTimeout(() => {
      saatSelesai(
        `Konfirmasi: Pesanan ${pesanan.id} (${pesanan.menu}) sudah siap disajikan!`
      );
    }, jedaMs);
  }