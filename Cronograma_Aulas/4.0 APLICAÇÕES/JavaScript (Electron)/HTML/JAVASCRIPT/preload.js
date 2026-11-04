// // Importa contextBridge e ipcRenderer do Electron
// const { contextBridge, ipcRenderer } = require('electron');
// // Expõe objeto 'alunos' no window do renderer
// contextBridge.exposeInMainWorld('alunos', {
//   listar: () => ipcRenderer.invoke('alunos:listar'),           // listar alunos
//   criar: dados => ipcRenderer.invoke('alunos:criar', dados),   // criar aluno
//   atualizar: dados => ipcRenderer.invoke('alunos:atualizar', dados),  // atualizar aluno
//   excluir: id => ipcRenderer.invoke('alunos:excluir', id)      // excluir aluno
// });

const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('auth', {
  login: dados => ipcRenderer.invoke('auth:login', dados),
  abrirCadastro: () => ipcRenderer.send('auth:abrirCadastro'),
  sair: () => ipcRenderer.send('auth:sair')
});
contextBridge.exposeInMainWorld('alunos', {
  listar: () => ipcRenderer.invoke('alunos:listar'),
  criar: dados => ipcRenderer.invoke('alunos:criar', dados),
  atualizar: dados => ipcRenderer.invoke('alunos:atualizar', dados),
  excluir: id => ipcRenderer.invoke('alunos:excluir', id)
});