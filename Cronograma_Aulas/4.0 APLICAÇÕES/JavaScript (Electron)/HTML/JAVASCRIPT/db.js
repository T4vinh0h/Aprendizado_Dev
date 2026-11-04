// // Importa módulo path do Node.js
// const path = require('node:path');
// // Carrega variáveis de ambiente do .env
// require('dotenv').config({
//   path: path.join(__dirname, '../../.env'),  // caminho até o .env
//   quiet: true                                // não exibe erro se não existir
// });
// // Importa driver mysql2 com suporte a Promises
// const mysql = require('mysql2/promise');

// // Cria pool de conexões com MySQL
// const pool = mysql.createPool({
//   host: process.env.DB_HOST,           // endereço do servidor
//   port: Number(process.env.DB_PORT),   // porta convertida para número
//   user: process.env.DB_USER,           // usuário do banco
//   password: process.env.DB_PASSWORD,   // senha do banco
//   database: process.env.DB_NAME,       // nome do banco
//   connectionLimit: 3,                  // limite de conexões
//   connectTimeout: 5000                 // timeout em ms
// });

// // Função auxiliar para lançar erros de validação
// function falhar(texto) {
//   const erro = new Error(texto);      // cria novo Error
//   erro.code = 'VALIDACAO';            // código customizado
//   throw erro;                          // lança o erro
// }
// // Função para validar se ID é inteiro positivo
// function validarId(id) {
//   if (!Number.isInteger(id) || id <= 0) {  // verifica se é inválido
//     falhar('Identificador inválido.');     // lança erro
//   }
// }

// // Função para validar dados do aluno
// function validarAluno(dados) {
//   const nome = typeof dados?.nome === 'string' ? dados.nome.trim() : '';  // extrai nome
//   const email = typeof dados?.email === 'string' ? dados.email.trim() : '';  // extrai email
//   if (!nome || nome.length > 100) falhar('Nome inválido.');  // valida nome
//   if (email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {  // valida email
//     falhar('E-mail inválido.');
//   }
//   return { nome, email };  // retorna dados validados
// }

// // Função para listar todos os alunos
// async function listar() {
//   const [linhas] = await pool.execute(
//     'SELECT id, nome, email FROM alunos ORDER BY id DESC'  // ordena por id decrescente
//   );
//   return linhas;  // retorna registros
// }

// // Função para criar novo aluno
// async function criar(dados) {
//   const { nome, email } = validarAluno(dados);  // valida dados
//   const [resultado] = await pool.execute(
//     'INSERT INTO alunos (nome, email) VALUES (?, ?)',  // placeholders
//     [nome, email]  // valores
//   );
//   return { id: resultado.insertId };  // retorna ID gerado
// }

// // Função para atualizar aluno existente
// async function atualizar(dados) {
//   validarId(dados?.id);  // valida ID
//   const { nome, email } = validarAluno(dados);  // valida dados
//   const [r] = await pool.execute(
//     'UPDATE alunos SET nome = ?, email = ? WHERE id = ?',
//     [nome, email, dados.id]  // valores
//   );
//   if (!r.affectedRows) falhar('Aluno não encontrado.');  // verifica se encontrou
// }

// // Função para excluir aluno
// async function excluir(id) {
//   validarId(id);  // valida ID
//   const [r] = await pool.execute(
//     'DELETE FROM alunos WHERE id = ?', [id]
//   );
//   if (!r.affectedRows) falhar('Aluno não encontrado.');  // verifica se encontrou
//   return { id };  // retorna ID excluído
// }

// // Exporta funções CRUD
// module.exports = { listar, criar, atualizar, excluir };

const path = require('node:path');
const { createHash } = require('node:crypto');
require('dotenv').config({
  path: path.join(__dirname, '../../.env'), quiet: true
});
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 3,
  connectTimeout: 5000
});

function falhar(texto) {
  const erro = new Error(texto);
  erro.code = 'VALIDACAO';
  throw erro;
}

function validarId(id) {
  if (!Number.isInteger(id) || id <= 0) {
    falhar('Identificador inválido.');
  }
}

function validarAluno(dados) {
  const nome = typeof dados?.nome === 'string' ? dados.nome.trim() : '';
  const email = typeof dados?.email === 'string' ? dados.email.trim() : '';
  const telefone = typeof dados?.telefone === 'string' ? dados.telefone.trim() : '';
  if (!nome || nome.length > 100) falhar('Nome inválido.');
  if (email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    falhar('E-mail inválido.');
  }
  if (!telefone || telefone.length > 15) falhar('Telefone inválido.');
  return { nome, email, telefone };
}

async function autenticar(dados) {
  const usuario = typeof dados?.usuario === 'string'
    ? dados.usuario.trim() : '';
  const senha = typeof dados?.senha === 'string'
    ? dados.senha : '';
  if (!usuario || usuario.length > 100 ||
      !senha || senha.length > 128) {
    falhar('Informe usuário e senha válidos.');
  }

  const senhaMd5 = createHash('md5')
    .update(senha, 'utf8')
    .digest('hex');
  const [linhas] = await pool.execute(
    'SELECT id, usuario FROM usuarios ' +
    'WHERE usuario = ? AND senha = ? LIMIT 1',
    [usuario, senhaMd5]
  );
  if (!linhas.length) {
    falhar('Usuário ou senha inválidos.');
  }
  return linhas[0];
}

async function listar() {
  const [linhas] = await pool.execute(
    'SELECT id, nome, email, telefone FROM alunos ORDER BY id DESC'
  );
  return linhas;
}

async function criar(dados) {
  const { nome, email, telefone } = validarAluno(dados);
  const [resultado] = await pool.execute(
    'INSERT INTO alunos (nome, email, telefone) VALUES (?, ?, ?)',
    [nome, email, telefone]
  );
  return { id: resultado.insertId };
}

async function atualizar(dados) {
  validarId(dados?.id);
  const { nome, email, telefone } = validarAluno(dados);
  const [r] = await pool.execute(
    'UPDATE alunos SET nome = ?, email = ?, telefone = ? WHERE id = ?',
    [nome, email, telefone, dados.id]
  );
  if (!r.affectedRows) falhar('Aluno não encontrado.');
}

async function excluir(id) {
  validarId(id);
  const [r] = await pool.execute(
    'DELETE FROM alunos WHERE id = ?', [id]
  );
  if (!r.affectedRows) falhar('Aluno não encontrado.');
  return { id };
}

function fechar() { return pool.end(); }

module.exports = { listar, criar, atualizar, excluir, autenticar, fechar };