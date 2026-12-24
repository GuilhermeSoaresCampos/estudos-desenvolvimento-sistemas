//Extrair o conteúdo entre parênteses (ex.: (texto aqui)).
const texto = "Este é um exemplo (texto teste).";

const resultado = texto.match(/\(([^)]+)\)/g);

console.log(resultado);