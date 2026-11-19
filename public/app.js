const lista = document.querySelector('#mensagens');
const formulario = document.querySelector('#formulario');
const aviso = document.querySelector('#aviso');
const conexao = document.querySelector('#conexao');
const enviar = document.querySelector('#enviar');
const nome = document.querySelector('#usuario');
const texto = document.querySelector('#texto');


async function atualizarMensagens() {
  try {
    const resposta = await fetch('/mensagens', { cache: 'no-store' });
    if (!resposta.ok) throw new Error('Não foi possível carregar mensagens.');
    const mensagens = await resposta.json();
    lista.replaceChildren();
    for (const mensagem of mensagens) {
      const li = document.createElement('li');
      const meta = document.createElement('div');
      meta.className = 'meta';
      const usuario = document.createElement('strong');
      usuario.textContent = mensagem.usuario;
      const hora = document.createElement('time');
      hora.textContent = mensagem.data ? new Date(mensagem.data).toLocaleString('pt-BR') : '';
      meta.append(usuario, hora);
      const conteudo = document.createElement('div');
      conteudo.className = 'texto';
      conteudo.textContent = mensagem.texto;
      li.append(meta, conteudo);
      lista.append(li);
    }
    conexao.textContent = `Online * ${mensagens.length} mensagens`;
     catch (erro) {
        conexao.textContent = 'Conexão Indisponivel!!!'
        aviso.textContent = erro.message;
     }
    }
    
