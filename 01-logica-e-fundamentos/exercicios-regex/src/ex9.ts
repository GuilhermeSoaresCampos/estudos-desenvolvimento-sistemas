//Achar todas as ocorrências da palavra “car” ou “bus”.
const text = "Estou estudando inglês e aprendi a palavra car e bus. Car significa carro e bus significa ônibus."; ;

const regex = /\b(car|bus)\b/g;
const matches = text.match(regex);

console.log("Ocorrências encontradas:");
if (matches) {
    matches.forEach(match => {
        console.log(match);
    });
}