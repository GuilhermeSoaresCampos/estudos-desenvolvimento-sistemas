/*function soma (n1: number, n2: number): void {               /// entre os parenteses é o parâmetro 

    console.log(n1 + n2); 

} 

 

let teclado = require(`prompt-sync`)(); 

 

let n1: number = parseInt(teclado(`Digite o primeiro número:`)); 

let n2: number = parseInt(teclado(`Digite o segundo número:`)); 

 

soma(n1,n2 ); 

 

console.log(`Fim do programa`); */

// Função com parematro (n1: number; n2: number) e COM retorno
function soma (n1: number, n2: number): number {               /// entre os parenteses é o parâmetro 
                let resultado: number = (n1 + n2)
                return resultado;

} 

 

let teclado = require(`prompt-sync`)(); 

 

let n1: number = parseInt(teclado(`Digite o primeiro número:`)); 

let n2: number = parseInt(teclado(`Digite o segundo número:`)); 

 
let retorno: number = soma(n1,n2 ); 

 console.log(retorno);

console.log(`Fim do programa`); 