type Tugas = { id: number; nama: string; durasiMs: number };

const jalankanTugasBerurutan = (
  saatSelesaiSemua: (totalMs: number) => void,
  ...daftarTugas: Tugas[]
): void => {
  let waktuTunggu = 15;

  for (const tugas of daftarTugas) {
    const { durasiMs, ...info } = tugas;
    waktuTunggu += durasiMs;
    const waktuSelesai = waktuTunggu;

    setTimeout(() => {
      console.log(
        `Tugas selesai pada ${waktuSelesai}ms -> ID: ${info.id}, Nama: ${info.nama}`
      );
    }, waktuSelesai);
  }

  setTimeout(() => {
    saatSelesaiSemua(waktuTunggu);
  }, waktuTunggu);
};

export default jalankanTugasBerurutan;