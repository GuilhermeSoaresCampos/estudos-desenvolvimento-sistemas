import './Aluno.css'

type AlunoProps = {
    nome: string;
    idade: number;
    curso: string;
}

function Aluno({ nome, idade, curso }: AlunoProps) {
    return (
        <div className="aluno">
            <h3>{nome}</h3>
            <p>Idade: {idade}</p>
            <p>Curso: {curso}</p>
        </div>
    );
}

export default Aluno;
