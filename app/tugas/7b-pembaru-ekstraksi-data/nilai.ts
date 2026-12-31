const perbaruiDanAmbil = (daftarNilai: number[], nilaiBaru: number): string => {
    daftarNilai[0] = nilaiBaru;
    const [nilai1, nilai2] = daftarNilai;
    return `Nilai 1: ${nilai1}, Nilai 2: ${nilai2}.`;
  };
  
  export default perbaruiDanAmbil;