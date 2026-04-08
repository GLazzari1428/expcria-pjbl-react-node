const URL_BASE = 'http://localhost:3001/api/discos';

export async function buscarDiscos(pagina = 1, limite = 6) {
  const resposta = await fetch(`${URL_BASE}?pagina=${pagina}&limite=${limite}`);
  if (!resposta.ok) {
    const dados = await resposta.json();
    throw new Error(dados.erro || 'Erro ao buscar discos.');
  }
  return resposta.json();
}

export async function buscarDiscoPorId(id) {
  const resposta = await fetch(`${URL_BASE}/${id}`);
  if (!resposta.ok) {
    const dados = await resposta.json();
    throw new Error(dados.erro || 'Erro ao buscar disco.');
  }
  return resposta.json();
}

export async function criarDisco(disco) {
  const resposta = await fetch(URL_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(disco)
  });
  if (!resposta.ok) {
    const dados = await resposta.json();
    throw new Error(dados.erro || 'Erro ao cadastrar disco.');
  }
  return resposta.json();
}

export async function atualizarDisco(id, disco) {
  const resposta = await fetch(`${URL_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(disco)
  });
  if (!resposta.ok) {
    const dados = await resposta.json();
    throw new Error(dados.erro || 'Erro ao atualizar disco.');
  }
  return resposta.json();
}

export async function deletarDisco(id) {
  const resposta = await fetch(`${URL_BASE}/${id}`, {
    method: 'DELETE'
  });
  if (!resposta.ok) {
    const dados = await resposta.json();
    throw new Error(dados.erro || 'Erro ao deletar disco.');
  }
  return resposta.json();
}
