export type Transaksi = {
    id: string;
    pelanggan: { nama: string; isMember: boolean };
    total: number;
  };
  
  export function buatAturanDiskonMember(persen: number) {
    return (trx: Transaksi): Transaksi => {
      if (trx.pelanggan.isMember) {
        return {
          ...trx,
          total: trx.total - (trx.total * persen) / 100,
        };
      }
      return { ...trx };
    };
  }
  
  export function buatAturanPajak(persen: number) {
    return (trx: Transaksi): Transaksi => {
      return {
        ...trx,
        total: trx.total + (trx.total * persen) / 100,
      };
    };
  }