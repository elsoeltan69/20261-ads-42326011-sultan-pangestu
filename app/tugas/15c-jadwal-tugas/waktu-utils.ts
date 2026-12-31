export function buatDebounce(
    aksi: (kataKunci: string) => void,
    jedaMs: number
  ): (kataKunci: string) => void {
    let timerId: ReturnType<typeof setTimeout> | null = null;
  
    return (kataKunci: string): void => {
      if (timerId !== null) {
        clearTimeout(timerId);
      }
      timerId = setTimeout(() => {
        aksi(kataKunci);
      }, jedaMs);
    };
  }