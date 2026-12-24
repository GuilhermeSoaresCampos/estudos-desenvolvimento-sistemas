import './App.css'
import Aluno from './components/Aluno/Aluno'
import alunosData from '../public/alunos.json'

type AlunoData = {
  nome: string;
  idade: number;
  curso: string;
}


function App() {
  return (
    <>
      <h1>Sistema de Alunos</h1>
      <h2>Total: {alunosData.length} alunos cadastrados</h2>
      <div className="alunos-container">
        {alunosData.map((aluno: AlunoData, index: number) => (
          <Aluno key={index} nome={aluno.nome} idade={aluno.idade} curso={aluno.curso} />
        ))}
      </div>
    </>
  )
}

export default App
