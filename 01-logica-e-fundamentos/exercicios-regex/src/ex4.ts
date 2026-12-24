//Achar todas as palavras que terminam com “s”.

const text = "Os gatos e os cachorros estão brincando nos jardins e parques.";

const resultado = text.match(/\b\w+s\b/g);

console.log("Palavras que terminam com 's':", resultado);