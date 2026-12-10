/*
Questão 10 🟡 (Escopo em loop)
Um desenvolvedor quer somar os valores de uma lista de pedidos e exibir o total no final. Preveja o resultado do código e explique qual problema pode acontecer se a variável `total` estiver dentro do `for`.
const pedidos = [30, 45, 20];

for (let i = 0; i < pedidos.length; i++) {
  let total = 0;
  total = total + pedidos[i];
}

console.log(total);
*/
