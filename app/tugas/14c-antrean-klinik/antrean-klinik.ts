type Pasien = { nomor: string; nama: string; poli: string };

const mulaiPanggilAntrean = (
  daftarPasien: Pasien[],
  intervalMs: number,
  saatDipanggil: (pasien: Pasien, sisa: number) => void,
  saatHabis: () => void
): void => {
  const salinan = [...daftarPasien];

  const id = setInterval(() => {
    if (salinan.length > 0) {
      const [pasien] = salinan.splice(0, 1);
      saatDipanggil(pasien, salinan.length);
    } else {
      clearInterval(id);
      saatHabis();
    }
  }, intervalMs);
};

export default mulaiPanggilAntrean;