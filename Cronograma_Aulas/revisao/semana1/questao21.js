/*
Questão 21 🔴 (Criação, estilo entrevista)
Escreva uma função `validarCadastro(dados)` que receba um objeto com `nome`, `email`, `idade` e `cupom` (o cupom é opcional). A função deve retornar um objeto com dois campos: `valido` (booleano) e `erros` (array de textos com as mensagens de erro).
Regras:
- `nome` é obrigatório e não pode ser vazio nem conter só espaços.
- `email` é obrigatório e precisa conter o caractere `@`.
- `idade` chega como texto (por exemplo, `"25"`) e precisa ser convertida para número. Deve estar entre 18 e 120.
- `cupom` é opcional. Se não existir (`undefined` ou `null`), não gera erro. Se existir, não pode ser texto vazio.
Teste com estes três casos e confirme que a saída está correta:
console.log(validarCadastro({ nome: "Ana", email: "ana@mail.com", idade: "25" }));
console.log(validarCadastro({ nome: "   ", email: "sem-arroba", idade: "15", cupom: "" }));
console.log(validarCadastro({ nome: "Bruno", email: "bruno@mail.com", idade: "abc", cupom: "BEMVINDO" }));
Dica: pense no que `Number("abc")` retorna e como `Number.isNaN` ajuda a detectar isso.
*/
