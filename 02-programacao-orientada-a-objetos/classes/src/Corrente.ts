import Conta from './Conta.js';

class Corrente extends Conta {

    private taxaManutencao: number;

    constructor(
        _titular: string,
        _saldo: number,
        _taxaManutencao: number,
    ) {
        super(_titular, _saldo);
        this.taxaManutencao = _taxaManutencao;
    }

    public getTaxaManuntencao(): number {
        return this.taxaManutencao;
    }

    public setTaxaManutencao(_taxaManutencao: number): void {
        this.taxaManutencao = _taxaManutencao;
    }

    public cobrarTaxa(): void {
        this.setSaldo(this.getSaldo()- (this.getSaldo() * this.taxaManutencao));
    }


}

export default Corrente;
