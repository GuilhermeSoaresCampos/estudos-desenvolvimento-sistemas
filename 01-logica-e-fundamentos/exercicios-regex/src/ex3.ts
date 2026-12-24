//Identificar palavras que começam com a letra “B”.

const text = "O cachorro brinca no jardim, enquanto o gato o observa.";

const resultado = text.match(/\bb\w*/g);

console.log("Palavras que começam com 'b':", resultado);
