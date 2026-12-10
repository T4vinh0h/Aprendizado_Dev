/*
Questão 20 🔴 (Refatoração)
Um colega entregou esta função para calcular o total de um carrinho. Ela funciona, mas tem problemas de legibilidade, mutação de dados e repetição. Refatore-a sem alterar o resultado para as entradas válidas, e explique cada mudança em um comentário.
var carrinho = [
  { nome: "Caneta", preco: 5, quantidade: 2 },
  { nome: "Caderno", preco: 20, quantidade: 1 },
  { nome: "Borracha", preco: 2, quantidade: 3 }
];

function calcularTotal(itens) {
  var total = 0;
  for (var i = 0; i < itens.length; i++) {
    itens[i].preco = itens[i].preco * 1;
    total = total + itens[i].preco * itens[i].quantidade;
  }
  return total;
}

console.log(calcularTotal(carrinho));
console.log(carrinho[0].preco);
Critérios: a função não deve alterar o array original. Use `const`, métodos funcionais (como `reduce`) e nomes claros. Depois da refatoração, a segunda linha de `console.log` deve continuar exibindo o preço original.
*/
