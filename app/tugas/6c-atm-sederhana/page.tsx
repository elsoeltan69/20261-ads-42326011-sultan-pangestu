import { cekSaldo, setorTunai, tarikTunai } from "./atm";

export default function Page() {
  let saldoTabungan: number = 100000;

  cekSaldo(saldoTabungan);
  saldoTabungan = setorTunai(saldoTabungan, 50000);
  saldoTabungan = tarikTunai(saldoTabungan, 40000);
  saldoTabungan = tarikTunai(saldoTabungan, 200000); // gagal: melebihi saldo
  cekSaldo(saldoTabungan);

  return <div>Tugas 6c — Cek hasil di Terminal</div>;
}