/*
Questão 19 🟡 (Caça ao bug)
Um sistema de pedidos calcula o valor final após aplicar um cupom de desconto. Um cliente reclamou que, ao usar o cupom com valor `0` em um pedido já zerado (por exemplo, um brinde), o sistema mostrou um preço de `"Sem preço informado"` em vez de `0`. Encontre o bug, explique a causa e corrija.
function exibirPrecoFinal(pedido) {
  const precoBase = pedido.preco || "Sem preço informado";
  const desconto = pedido.desconto || 0;
  const precoFinal = precoBase - desconto;
  return `Preço final: R$ ${precoFinal}`;
}

console.log(exibirPrecoFinal({ preco: 0, desconto: 0 }));
console.log(exibirPrecoFinal({ preco: 100, desconto: 10 }));
console.log(exibirPrecoFinal({ preco: 50 }));
Pergunta extra: o código tem mais de um problema? Liste todos antes de corrigir.
*/
