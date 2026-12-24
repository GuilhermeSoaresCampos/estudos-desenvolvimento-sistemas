import './AlunoCard.css'
import alunosData from '../../../public/alunos.json'

type AlunoCardData = {
    nome: string,
    idade: number,
    curso: string
}

function AlunoCard() {
    return (
        <>
            {alunosData.map((aluno: AlunoCardData, index: number) => (
                <section key={index} className="card">
                    <h2>{aluno.nome}</h2>
                    <p>Idade: {aluno.idade}</p>
                    <p>Curso: {aluno.curso}</p>
                </section>
            ))}
        </>
    );
}

export default AlunoCard;