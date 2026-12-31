type DataMhs = { nama: string; nilai: number[] };
type HasilEvaluasi = { nama: string; rataRata: number; status: string };

export function buatPenilai(batasLulus: number, labelLulus: string) {
  return (mhs: DataMhs): HasilEvaluasi => {
    let total = 0;
    for (const n of mhs.nilai) {
      total += n;
    }
    const rataRata = mhs.nilai.length === 0 ? 0 : total / mhs.nilai.length;
    const status = rataRata >= batasLulus ? labelLulus : "Remedial";

    return { nama: mhs.nama, rataRata, status };
  };
}

export function evaluasiBanyak(
  penilai: (mhs: DataMhs) => HasilEvaluasi,
  ...daftarMhs: DataMhs[]
): HasilEvaluasi[] {
  const hasil: HasilEvaluasi[] = [];
  for (const mhs of daftarMhs) {
    hasil.push(penilai(mhs));
  }
  return hasil;
}