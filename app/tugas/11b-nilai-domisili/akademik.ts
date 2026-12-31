type Mahasiswa = {
    nama: string;
    alamat: { kota: string; kodePos: string };
    nilai: number[];
  };
  
  export function hitungRataRataNilai(mhs: Mahasiswa): number {
    const { nilai } = mhs;
    let total = 0;
    for (const n of nilai) {
      total += n;
    }
    return nilai.length === 0 ? 0 : total / nilai.length;
  }
  
  export function saringMahasiswaLuarKota(
    daftarMhs: Mahasiswa[],
    kotaKampus: string
  ): Mahasiswa[] {
    const hasil: Mahasiswa[] = [];
    for (const mhs of daftarMhs) {
      if (mhs.alamat.kota !== kotaKampus) {
        hasil.push(mhs);
      }
    }
    return hasil;
  }