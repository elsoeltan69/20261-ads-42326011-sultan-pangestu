export const cekSaldo = (saldo: number): void => {
    console.log(`Saldo saat ini: Rp${saldo}`);
  };
  
  export const setorTunai = (saldo: number, jumlah: number): number => {
    if (jumlah > 0) {
      console.log(`Setor tunai Rp${jumlah} berhasil.`);
      return saldo + jumlah;
    } else {
      console.log("Setor gagal: jumlah harus lebih dari 0.");
      return saldo;
    }
  };
  
  export const tarikTunai = (saldo: number, jumlah: number): number => {
    if (jumlah > 0 && jumlah <= saldo) {
      console.log(`Tarik tunai Rp${jumlah} berhasil.`);
      return saldo - jumlah;
    } else {
      console.log(
        `Tarik tunai Rp${jumlah} gagal: saldo tidak cukup atau nominal tidak valid.`
      );
      return saldo;
    }
  };