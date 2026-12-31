export function hitungSubtotal(item: {
    nama: string;
    harga: number;
    qty: number;
  }): number {
    return item.harga * item.qty;
  }
  
  export function hitungDiskon(total: number, isMember: boolean): number {
    if (isMember && total >= 200000) {
      return total * 0.15;
    } else if (isMember) {
      return total * 0.05;
    } else {
      return 0;
    }
  }