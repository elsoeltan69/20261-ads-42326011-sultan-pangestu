export function formatProfil(mhs: {
    nim: string;
    nama: string;
    ipk: number;
  }): string {
    const { nim, nama } = mhs;
    let status: string;
  
    if (mhs.ipk >= 3.5) {
      status = "Cumlaude";
    } else {
      status = "Reguler";
    }
  
    return `${nim} - ${nama} (${status})`;
  }