const apakahAda = (daftar: string[], target: string): boolean => {
    let i = 0;
    while (i < daftar.length) {
      if (daftar[i] === target) {
        return true;
      }
      i++;
    }
    return false;
  };
  
  export default apakahAda;