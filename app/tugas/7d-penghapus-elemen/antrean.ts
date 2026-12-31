export function hapusDariAntrean(daftar: string[], indeks: number): string[] {
    if (indeks >= 0 && indeks < daftar.length) {
      daftar.splice(indeks, 1);
    } else {
      console.log("Indeks tidak ditemukan.");
    }
    return daftar;
  }