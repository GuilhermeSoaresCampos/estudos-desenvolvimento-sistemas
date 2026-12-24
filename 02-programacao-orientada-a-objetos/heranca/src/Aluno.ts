import Pessoa from "./Pessoa.js";   

class Aluno extends Pessoa {
    // Atributos
    private matricula: number;

    // Construtor
    constructor(
        _nome: string, 
        _email: string, 
        _matricula: number,
        _cpf: number,
    ) {
        super(_nome, _cpf, _email); //chama o construtor da classe base 
        this.matricula = _matricula;
        
}
public getMatricula(): number {
    return this.matricula; 

}

public setMatricula(matricula: number): void {
    this.matricula = matricula;


}

public estudar(): void {
    console.log(`O aluno ${this.getNome()} está estudando!`);


}
}
export default Aluno;

