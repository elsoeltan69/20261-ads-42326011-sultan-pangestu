const cekKoordinatValid = (
    denah: unknown[][],
    baris: number,
    kolom: number
  ): boolean => {
    return (
      baris >= 0 &&
      baris < denah.length &&
      kolom >= 0 &&
      kolom < denah[baris].length
    );
  };
  
  export default cekKoordinatValid;