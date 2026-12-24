import Aluno from "./Aluno.js";
import Professor from "./Professor.js";


//Instanciando professor
let prof: Professor = new Professor(
    "Bernardo Jacinto Rocha",
     29597913876,
     "bernardorochajacinto@arte.com",
     85858981);

//Instanciando alunos
let a1: Aluno = new Aluno(
    "Maria Da Silva",
     "silvamariada@live.com",
     29587919845,
     85850984);

     let a2: Aluno = new Aluno(
    "Roberto Almeida Carlos",
     "robertocarlosalmeida@barco.com",
     29567293562,
     65432197);


     prof.apresentar();

        a1.apresentar();
        a1.estudar();
        
        a2.apresentar();
        a2.estudar();



