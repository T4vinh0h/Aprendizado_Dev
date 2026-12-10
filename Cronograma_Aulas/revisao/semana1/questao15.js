/*
Questão 15 🟡 (NaN em cálculo)
Um relatório de vendas gerou o valor `NaN` em uma célula. Dado o código abaixo, identifique onde o `NaN` surgiu e proponha uma forma de tratá-lo antes de exibir.
const vendasDoMes = [100, 250, "abc", 300];
let total = 0;
for (const venda of vendasDoMes) {
  total += venda;
}
console.log(total);
Dica: observe o tipo de cada elemento e pense no que `Number.isNaN` retorna.
*/
