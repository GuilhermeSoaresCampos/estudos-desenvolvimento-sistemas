//Identificar todas as palavras que começam com letra maiúscula.

const text = "Alice e Bob são amigos. Eles gostam de jogar futebol juntos.";

const resultado = text.match(/\b[A-Z][a-zA-Z]*\b/g);            

console.log("Palavras que começam com letra maiúscula encontradas:", resultado);    