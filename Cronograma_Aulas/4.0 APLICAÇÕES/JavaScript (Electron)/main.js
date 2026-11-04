// // Importa do Electron: app, BrowserWindow, ipcMain, dialog
// const { app, BrowserWindow, ipcMain, dialog } = require('electron');
// // Importa módulo path do Node.js para caminhos de arquivos
// const path = require('node:path');
// // Importa o módulo de banco de dados com funções CRUD
// const db = require('./HTML/JAVASCRIPT/db');
// // Variável global para armazenar a janela principal
// let janela;

// // Função para registrar handlers IPC com verificação de segurança
// function registrar(canal, acao) {
//   // Registra handler assíncrono para o canal especificado
//   ipcMain.handle(canal, async (evento, dados) => {
//     // Verifica se mensagem veio da janela e frame principal (segurança)
//     if (!janela || evento.sender !== janela.webContents ||
//         evento.senderFrame !== janela.webContents.mainFrame) {
//       // Retorna erro se origem não for autorizada
//       return { ok: false, erro: 'Origem não autorizada.' };
//     }
//     // Tenta executar ação e retorna sucesso com dados
//     try { return { ok: true, dados: await acao(dados) }; }
//     // Captura erros e retorna mensagem genérica de falha
//     catch (erro) { return { ok: false, erro: 'Falha na operação.' }; }
//   });
// }
// // Registra canal para listar alunos
// registrar('alunos:listar', () => db.listar());
// // Registra canal para criar aluno
// registrar('alunos:criar', dados => db.criar(dados));
// // Registra canal para atualizar aluno
// registrar('alunos:atualizar', dados => db.atualizar(dados));
// // Registra canal para excluir aluno com confirmação
// registrar('alunos:excluir', async id => {
//   // Exibe caixa de diálogo de confirmação
//   const resposta = await dialog.showMessageBox(janela, {
//     type: 'question',          // tipo: pergunta
//     buttons: ['Cancelar', 'Excluir'],  // botões disponíveis
//     defaultId: 0,              // botão padrão: Cancelar
//     cancelId: 0,              // botão de cancelamento: Cancelar
//     message: `Excluir o aluno de código ${id}?`  // mensagem
//   });
//   // Se usuário clicou em Cancelar, retorna cancelado
//   if (resposta.response !== 1) return { cancelado: true };
//   // Se usuário clicou em Excluir, executa exclusão
//   return db.excluir(id);
// });

// // Função para criar e configurar a janela principal
// function criarJanela() {
//   // Cria nova janela do BrowserWindow
//   janela = new BrowserWindow({
//     width: 900,              // largura em pixels
//     height: 680,             // altura em pixels
//     webPreferences: {
//       nodeIntegration: false,         // desativa Node.js por segurança
//       contextIsolation: true,        // isola contexto do renderer
//       // caminho do script preload
//       preload: path.join(__dirname, 'HTML/JAVASCRIPT/preload.js')
//     }
//   });
//   // Carrega o arquivo HTML principal
//   janela.loadFile(path.join(__dirname, 'HTML/index.html'));
// }

// // Quando Electron estiver pronto, cria a janela
// app.whenReady().then(criarJanela);
// // Evento quando todas as janelas são fechadas
// app.on('window-all-closed', () => {
//   // Se não for macOS, encerra o aplicativo
//   if (process.platform !== 'darwin') app.quit();
// });
// // Evento quando app é ativado (macOS)
// app.on('activate', () => {
//   // Se não houver janelas, cria uma nova
//   if (BrowserWindow.getAllWindows().length === 0) {
//     criarJanela();
//   }
// });

const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const db = require('./HTML/JAVASCRIPT/db');
const paginas = {
  login: pathToFileURL(path.join(__dirname, 'HTML/login.html')).href,
  cadastro: pathToFileURL(path.join(__dirname, 'HTML/index.html')).href
};
let janela;
let sessao = null;

function origemValida(evento, pagina) {
  return Boolean(janela && !janela.isDestroyed() &&
    evento.sender === janela.webContents &&
    evento.senderFrame &&
    evento.senderFrame === janela.webContents.mainFrame &&
    evento.senderFrame.url === paginas[pagina]);
}

function mensagemErro(erro) {
  if (erro.code === 'VALIDACAO') return erro.message;
  if (erro.code === 'ER_DUP_ENTRY') return 'E-mail já cadastrado.';
  if (erro.code === 'ER_ACCESS_DENIED_ERROR') return 'Confira usuário e senha.';
  if (erro.code === 'ER_BAD_DB_ERROR' || erro.code === 'ER_NO_SUCH_TABLE') {
    return 'Execute o banco.sql no servidor correto.';
  }
  return 'Confira o serviço MySQL e a configuração no .env.';
}

function registrar(canal, acao) {
  ipcMain.handle(canal, async (evento, dados) => {
    if (!origemValida(evento, 'cadastro') || !sessao) {
      return { ok: false, erro: 'Faça login para continuar.' };
    }
    try {
      return { ok: true, dados: await acao(dados) };
    } catch (erro) {
      console.error('Falha no CRUD:', erro.code || 'ERRO');
      return { ok: false, erro: mensagemErro(erro) };
    }
  });
}

ipcMain.handle('auth:login', async (evento, dados) => {
  if (!origemValida(evento, 'login')) {
    return { ok: false, erro: 'Origem não autorizada.' };
  }
  try {
    sessao = null;
    sessao = await db.autenticar(dados);
    return { ok: true };
  } catch (erro) {
    console.error('Falha no login:', erro.code || 'ERRO');
    return { ok: false, erro: mensagemErro(erro) };
  }
});

ipcMain.on('auth:abrirCadastro', evento => {
  if (!origemValida(evento, 'login') || !sessao) return;
  janela.loadFile(path.join(__dirname, 'HTML/index.html'));
});
ipcMain.on('auth:sair', evento => {
  if (!origemValida(evento, 'cadastro') || !sessao) return;
  sessao = null;
  janela.loadFile(path.join(__dirname, 'HTML/login.html'));
});

registrar('alunos:listar', () => db.listar());
registrar('alunos:criar', dados => db.criar(dados));
registrar('alunos:atualizar', dados => db.atualizar(dados));
registrar('alunos:excluir', async id => {
  const resposta = await dialog.showMessageBox(janela, {
    type: 'question', buttons: ['Cancelar', 'Excluir'],
    defaultId: 0, cancelId: 0,
    message: `Excluir o aluno de código ${id}?`
  });
  if (resposta.response !== 1) return { cancelado: true };
  return db.excluir(id);
});

function criarJanela() {
  sessao = null;
  janela = new BrowserWindow({
    width: 900, height: 680,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'HTML/JAVASCRIPT/preload.js')
    }
  });
  janela.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  janela.webContents.on('will-navigate', evento => evento.preventDefault());
  janela.loadFile(path.join(__dirname, 'HTML/login.html'));
  janela.on('closed', () => {
    sessao = null;
    janela = null;
  });
}

app.whenReady().then(criarJanela);
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    criarJanela();
  }
});

let encerrando = false;
app.on('before-quit', evento => {
  if (encerrando) return;
  evento.preventDefault();
  encerrando = true;
  db.fechar().catch(() => {}).finally(() => app.quit());
});