export function tambahTugas(daftar: string[], tugasBaru: string): number {
    daftar.push(tugasBaru);
    return daftar.length;
  }