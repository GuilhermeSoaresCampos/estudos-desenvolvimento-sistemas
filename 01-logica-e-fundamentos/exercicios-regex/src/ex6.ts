//Encontrar todas as sequências de 3 dígitos seguidos (ex.: 456, 789).

const text = "Aqui estão alguns números: 123, 456, 789, e também 12 e 3456.";

const resultado = text.match(/\b\d{3}\b/g);

console.log("Sequências de 3 dígitos encontradas:", resultado);