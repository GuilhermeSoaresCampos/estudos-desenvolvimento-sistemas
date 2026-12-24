import Corrente from "./Corrente.js";
import Poupanca from "./Poupanca.js";

let corrente: Corrente= new Corrente("Felipe Santos", 1000, 0.08);
corrente.depositar(200);
corrente.cobrarTaxa();
corrente.sacar(2000);
let saldoRetornado = corrente.recuperarSaldo();
console.log(`O saldo do cliente ${corrente.getTitular()} é de R$ ${(saldoRetornado).toFixed(2)}`);

let poupanca: Poupanca= new Poupanca("Mateus Silva", 200, 0.06);
poupanca.depositar(75.12);
poupanca.renderJuros();
poupanca.sacar(100);
saldoRetornado = poupanca.recuperarSaldo();
console.log(`O saldo do cliente ${poupanca.getTitular()} é de R$ ${(saldoRetornado).toFixed(2)}`);

