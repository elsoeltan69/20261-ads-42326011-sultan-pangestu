export const gabungBelanja = function (
    daftarA: string[],
    daftarB: string[]
  ): string[] {
    return [...daftarA, ...daftarB, "Kantong Belanja"];
  };