let teclado = require (`prompt-sync`)()

console.log(`- ======================= -`);
console.log(`- = Gasolina 5,50/litro = -`);
console.log(`- == Etanol 4,00/litro == -`);
console.log(`- ======================= -`);

let LitroG: number = 0;
let LitroE: number = 0;
let etanolR: number = 0;
let gasolinaR: number = 0;

console.log(`Responda com Etanol ou Gasolina`);
let pergunta: string = teclado(`qual tipo de combustível você quer? R:`);

if (pergunta == `etanol` || pergunta == `Etanol`){
    LitroE = parseInt(teclado(`Coloque quantos litros de Etanol você quer: `));
    if (LitroE >= 20){
        etanolR = (4 * LitroE) / 1.05;
    }
    else{
        etanolR = (4 * LitroE);
    }
    console.log(`O Preço vai ficar ${etanolR}`);

}
else if (pergunta == `gasolina` || pergunta == `Gasolina`){ 
    LitroG = parseInt(teclado(`Coloque quantos litros de Gasolina você quer: `));
    if (LitroG >= 20){
        gasolinaR = (5.50 * LitroG) / 1.05;
    }
    else{
        gasolinaR = (5.50 * LitroG);
    }
    console.log(`O preço vai ficar ${gasolinaR}`);
}
else{
    console.log(`Responda com "Gasolina" ou "Etanol"`);
};