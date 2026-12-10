/*
Questão 1 🟢 (Cadastro e validação de cliente)
Um e-commerce precisa guardar e validar os dados de um cliente que acabou de 
se cadastrar via terminal: nome, e-mail, cidade e data de nascimento. 
Declare essas variáveis com a palavra-chave mais adequada e exiba uma mensagem 
de boas-vindas usando template literal, seguindo estas condições:

- Tratamento de entrada: Use o operador Nullish Coalescing (??) para garantir 
  que nenhum campo fique como null caso o usuário cancele o prompt.
- Validação da data (__/__/____): Verifique se a data possui exatamente 10 
  caracteres e barras nas posições corretas (índices 2 e 5). Em seguida, 
  separe dia, mês e ano, converta-os explicitamente com Number() e garanta que 
  sejam números válidos (dia de 1 a 31, mês de 1 a 12 e ano de 1900 a 2026).
- Validação do e-mail: Converta o e-mail explicitamente com Boolean() e 
  verifique se ele contém os caracteres "@" e ".".
- Exibição final: Utilize avaliação Truthy/Falsy e operadores lógicos (&&) 
  para exibir a mensagem de boas-vindas se todos os dados forem válidos, ou 
  uma mensagem de erro caso contrário.
*/


const prompt = require('prompt-sync')();

const nome = prompt(`Digite seu nome: `) ?? "";
const email = prompt(`Digite seu email: `) ?? "";
const cidade = prompt(`Digite sua cidade natal: `) ?? "";
const dataNascimento = Number(prompt(`Digite sua data de nascimento: `));

let email_valido = Boolean(email.includes("@" && ".com"));

if (nome && email_valido && cidade && dataNascimento){
 console.log(`Bem-vindo(a), ${nome}! Seu cadastro em ${cidade} foi concluído.`)
}else{
 console.log(`Erro: preencha todos os campos para continuar.`);
}