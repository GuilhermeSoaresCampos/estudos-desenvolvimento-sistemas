class Pessoa {
    private nome: string;
    private cpf: number;
    private email: string;

    constructor(nome: string, cpf: number, email: string) {
        this.nome = nome;
        this.cpf = cpf;
        this.email = email;
    }
    public getNome(): string {
        return this.nome;
    }

    public setNome(_nome: string): void {
        this.nome = _nome;
    }
    public getCpf(): number {
        return this.cpf;
    }

    public setCpf(_Cpf: number): void {
        this.cpf = _Cpf;
    }

    public getEmail(): string {
        return this.email;
    }

    public setEmail(_email: string): void {
        this.email = _email;
    }
    public apresentar(): void {
        console.log(`Olá, meu nome é ${this.nome}!`);

}

}



export default Pessoa;