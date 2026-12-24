//Encontrar todas as ocorrências da palavra "dog" em um texto.

const texto = "Meu Dog gosta de peixe.";

const resultado = texto.match(/Dog/g);

console.log(resultado);
