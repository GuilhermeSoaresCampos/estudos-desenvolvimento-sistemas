//Localizar todos os números (ex.: 123, 45, 6789).

const number = "O número 123 está aqui, e o número 45 também, além do número 6789.";

const resultado = number.match(/\d+/g);

console.log("Números encontrados:", resultado);