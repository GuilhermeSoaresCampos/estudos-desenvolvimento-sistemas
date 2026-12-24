//Localizar palavras com exatamente 4 letras.
const text = "Esta é uma palavra de quatro letras: nota. Outra palavra de quatro letras: casa.";

const resultado = text.match(/\b\w{4}\b/g);

console.log("Palavras com exatamente 4 letras encontradas:", resultado);
