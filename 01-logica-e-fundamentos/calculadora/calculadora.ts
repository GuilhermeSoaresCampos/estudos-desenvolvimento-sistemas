/*
Aula:Calculadora
*/

let teclado = require('prompt-sync')();

let cond: number = 0;
let numero: number = 0;
let numero2: number = 0;

do {
    console.log(`Digite a operação desejada:`);
    console.log(`1 - Adição`);
    console.log(`2 - Subtração`);
    console.log(`3 - Divisão`);
    console.log(`4 - Multiplicação`);
    console.log(`0 - Sair`);

    cond = parseInt(teclado(`Digite sua opção:`));
    console.clear();

   
    let numero: number = parseFloat(teclado("Digite o primeiro número: "));
    let numero2: number = parseFloat(teclado("Digite o segundo número: "));
    
    
    if (cond == 1) {
        console.log(`Resultado: ${numero + numero2}`);
    } else if (cond == 2) {
        console.log(`Resultado: ${numero - numero2}`);
    } else if (cond == 3) {
        if (numero2 === 0) {
            console.log(`divisão por zero não é permitida.`);
        } else if (numero === 0){
            console.log(`divisão por zero não é permitida.`);
        } 
        else {
            console.log(`Resultado: ${numero / numero2}`);
        }
    } else if (cond == 4) {
        console.log(`Resultado: ${numero * numero2}`);
    } else if (cond == 0) {

    
        console.log(`Saindo do programa`);
    } else {
        console.log(`Opção inválida. Tente novamente.`);
    }

    console.log(); 

} while (cond !== 0);
