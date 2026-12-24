//Valide endereços de e-mail simples (ex.: teste@exemplo.com).

// Regex para e-mails simples (exemplo@dominio.com)
const regex = /^[\w.-]+@[\w-]+\.[a-zA-Z]{2,}$/;

const emails = [
	"teste@exemplo.com",
	"usuario@dominio.com.br",
	"invalido@dominio",
	"outro.teste@site.org",
	"errado@.com"
];

emails.forEach(email => {
	const resultado = regex.test(email);
	if (resultado) {
		console.log(`Email válido: ${email}`);
	} else {
		console.log(`Email inválido: ${email}`);
	}
});


