import Conta from './Conta.js'

class Poupanca extends Conta {

    private taxaRendimento: number;

    constructor(
        _titular: string,
        _saldo: number,
        _taxaRendimento: number,
    ) {
        super(_titular, _saldo);
        this.taxaRendimento = _taxaRendimento
    }

    public getTaxaRendimento(): number {
        return this.taxaRendimento;
    }

    public setTaxaRendimento(_taxaRendimento: number): void {
        this.taxaRendimento = _taxaRendimento;
    }

    public renderJuros(): void {
        this.setSaldo((this.getSaldo() * this.taxaRendimento) + this.getSaldo());

    }
}
export default Poupanca
