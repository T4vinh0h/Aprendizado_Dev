// // Seleciona elementos do DOM
// const formulario = document.getElementById('formulario');
// const nome = document.getElementById('nome');
// const email = document.getElementById('email');
// const lista = document.getElementById('lista');
// const mensagem = document.getElementById('mensagem');

// // Função para exibir mensagem ao usuário
// function avisar(texto) { mensagem.textContent = texto; }

// // Função para verificar resposta da API
// function conferir(resposta) {
//   if (!resposta.ok) throw new Error(resposta.erro);  // lança erro se não ok
//   return resposta.dados;                            // retorna dados
// }

// // Função para carregar lista de alunos (primeira versão)
// async function carregar() {
//   const alunos = conferir(await window.alunos.listar());  // chama API
//   lista.replaceChildren();                                 // limpa tabela
//   for (const aluno of alunos) {                          // itera alunos
//     const linha = document.createElement('tr');            // cria linha
//     for (const valor of [aluno.id, aluno.nome, aluno.email]) {  // itera valores
//       const celula = document.createElement('td');          // cria célula
//       celula.textContent = valor;                          // define texto
//       linha.appendChild(celula);                           // adiciona à linha
//     }
//     lista.appendChild(linha);                              // adiciona linha
//   }
// }

// // Função para consultar com tratamento de erro
// function consultar() {
//   carregar().catch(erro => avisar(erro.message));  // trata erro
// }
// document.getElementById('recarregar')  // botão recarregar
//   .addEventListener('click', consultar);  // evento clique
// consultar();  // carrega na inicialização

// // Função wrapper para executar tarefas com tratamento de erro
// async function executar(tarefa) {
//   try {
//     await tarefa();                     // aguarda tarefa
//   } catch (erro) {
//     avisar(erro.message);              // exibe erro
//   }
// }

// // Função para limpar formulário (primeira versão)
// function limpar() {
//   formulario.reset();  // reseta campos
// }

// // Evento de submit para criar aluno
// formulario.addEventListener('submit', evento => {
//   evento.preventDefault();  // previne reload
//   executar(async () => {
//     const dados = { nome: nome.value.trim(), email: email.value.trim() };  // dados
//     conferir(await window.alunos.criar(dados));  // cria aluno
//     limpar();                                    // limpa formulário
//     await carregar();                            // recarrega lista
//     avisar('Aluno cadastrado.');                 // mensagem sucesso
//   });
// });

// // Variável para ID em edição
// let idEdicao = null;

// // Função limpar sobrescrita para resetar edição
// function limpar() {
//   formulario.reset();                                              // reseta campos
//   idEdicao = null;                                                // reseta ID
//   document.getElementById('salvar').textContent = 'Cadastrar';     // restaura botão
//   document.getElementById('tituloFormulario').textContent = 'Novo aluno';  // restaura título
//   document.getElementById('cancelar').hidden = true;              // esconde cancelar
// }
// document.getElementById('cancelar')  // botão cancelar
//   .addEventListener('click', limpar);  // evento clique

// // Função para preencher formulário para edição
// function editar(aluno) {
//   idEdicao = aluno.id;                                                // armazena ID
//   nome.value = aluno.nome;                                            // preenche nome
//   email.value = aluno.email;                                          // preenche email
//   document.getElementById('salvar').textContent = 'Salvar alterações';  // altera botão
//   document.getElementById('tituloFormulario').textContent = 'Editar aluno';  // altera título
//   document.getElementById('cancelar').hidden = false;                  // mostra cancelar
//   nome.focus();                                                       // foco no nome
// }

// // Função factory para criar botões
// function botao(texto, acao) {
//   const btn = document.createElement('button');  // cria botão
//   btn.type = 'button';                            // tipo button
//   btn.textContent = texto;                        // texto
//   btn.addEventListener('click', acao);             // evento clique
//   return btn;                                      // retorna botão
// }

// // Função para criar célula de ações (primeira versão)
// function acoesAluno(aluno) {
//   const celula = document.createElement('td');                    // cria célula
//   celula.appendChild(botao('Editar', () => editar(aluno)));       // botão editar
//   return celula;                                                  // retorna célula
// }

// // Função carregar sobrescrita para incluir botões
// async function carregar() {
//   const alunos = conferir(await window.alunos.listar());  // chama API
//   lista.replaceChildren();                                 // limpa tabela
//   for (const aluno of alunos) {                          // itera alunos
//     const linha = document.createElement('tr');            // cria linha
//     for (const valor of [aluno.id, aluno.nome, aluno.email]) {  // itera valores
//       const celula = document.createElement('td');          // cria célula
//       celula.textContent = valor;                          // define texto
//       linha.appendChild(celula);                           // adiciona à linha
//     }
//     linha.appendChild(acoesAluno(aluno));  // adiciona ações
//     lista.appendChild(linha);             // adiciona linha
//   }
// }

// // Evento submit sobrescrito para incluir edição
// formulario.addEventListener('submit', evento => {
//   evento.preventDefault();  // previne reload
//   executar(async () => {
//     const dados = { nome: nome.value.trim(), email: email.value.trim() };  // dados
//     if (idEdicao === null) {  // novo cadastro
//       conferir(await window.alunos.criar(dados));
//     } else {                   // edição
//       conferir(await window.alunos.atualizar({ id: idEdicao, ...dados }));
//     }
//     limpar();                // limpa formulário
//     await carregar();        // recarrega lista
//     avisar('Aluno salvo.');  // mensagem sucesso
//   });
// });

// // Função para excluir aluno
// async function excluirAluno(id) {
//   const r = conferir(await window.alunos.excluir(id));  // chama API
//   if (r.cancelado) return;                              // se cancelado, encerra
//   if (idEdicao === id) limpar();                        // se editando, limpa
//   await carregar();                                      // recarrega lista
//   avisar('Aluno excluído.');                            // mensagem sucesso
// }

// // Função acoesAluno sobrescrita para incluir excluir
// function acoesAluno(aluno) {
//   const celula = document.createElement('td');  // cria célula
//   celula.appendChild(botao('Editar', () => editar(aluno)));  // botão editar
//   celula.appendChild(botao('Excluir', () => {                 // botão excluir
//     executar(() => excluirAluno(aluno.id));
//   }));
//   return celula;  // retorna célula
// }

const formulario = document.getElementById('formulario');
const nome = document.getElementById('nome');
const email = document.getElementById('email');
const telefone = document.getElementById('telefone');
const lista = document.getElementById('lista');
const mensagem = document.getElementById('mensagem');

let ocupado = false;
let idEdicao = null;

function avisar(texto) { mensagem.textContent = texto; }

function conferir(resposta) {
  if (!resposta.ok) throw new Error(resposta.erro);
  return resposta.dados;
}

function limpar() {
  formulario.reset();
  idEdicao = null;
  document.getElementById('salvar').textContent = 'Cadastrar';
  document.getElementById('tituloFormulario').textContent = 'Novo aluno';
  document.getElementById('cancelar').hidden = true;
}

document.getElementById('cancelar')
  .addEventListener('click', limpar);

function editar(aluno) {
  idEdicao = aluno.id;
  nome.value = aluno.nome;
  email.value = aluno.email;
  telefone.value = aluno.telefone;
  document.getElementById('salvar').textContent = 'Salvar alterações';
  document.getElementById('tituloFormulario').textContent = 'Editar aluno';
  document.getElementById('cancelar').hidden = false;
  nome.focus();
}

function botao(texto, acao) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = texto;
  btn.addEventListener('click', acao);
  return btn;
}

async function excluirAluno(id) {
  const r = conferir(await window.alunos.excluir(id));
  if (r.cancelado) return;
  if (idEdicao === id) limpar();
  await atualizarLista('Aluno excluído.');
}

function acoesAluno(aluno) {
  const celula = document.createElement('td');
  celula.appendChild(botao('Editar', () => editar(aluno)));
  celula.appendChild(botao('Excluir', () => {
    executar(() => excluirAluno(aluno.id));
  }));
  return celula;
}

async function carregar() {
  const alunos = conferir(await window.alunos.listar());
  lista.replaceChildren();
  for (const aluno of alunos) {
    const linha = document.createElement('tr');
    for (const valor of [aluno.id, aluno.nome, aluno.email, aluno.telefone]) {
      const celula = document.createElement('td');
      celula.textContent = valor;
      linha.appendChild(celula);
    }
    linha.appendChild(acoesAluno(aluno));
    lista.appendChild(linha);
  }
}

async function executar(tarefa) {
  if (ocupado) return;
  ocupado = true;
  const campos = document.querySelectorAll('button, input');
  campos.forEach(el => { el.disabled = true; });
  try { await tarefa(); }
  catch (erro) { avisar(erro.message); }
  finally {
    ocupado = false;
    campos.forEach(el => { el.disabled = false; });
  }
}

async function atualizarLista(texto) {
  try { await carregar(); avisar(texto); }
  catch (erro) {
    avisar(texto + ' Lista desatualizada. Use Atualizar lista.');
  }
}

function consultar() {
  executar(async () => {
    await carregar();
    avisar('Lista atualizada.');
  });
}

document.getElementById('recarregar')
  .addEventListener('click', consultar);

formulario.addEventListener('submit', evento => {
  evento.preventDefault();
  executar(async () => {
    const dados = { nome: nome.value.trim(), email: email.value.trim(), telefone: telefone.value.trim() };
    if (idEdicao === null) conferir(await window.alunos.criar(dados));
    else conferir(await window.alunos.atualizar({ id: idEdicao, ...dados }));
    limpar();
    await atualizarLista('Aluno salvo.');
  });
});

document.getElementById('sair').addEventListener('click', () => {
  if (ocupado) return;
  window.auth.sair();
});

consultar();