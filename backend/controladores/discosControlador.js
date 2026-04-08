const conexao = require('../banco/conexao');

const listarTodos = (req, res) => {
  const pagina = parseInt(req.query.pagina) || 1;
  const limite = parseInt(req.query.limite) || 10;
  const offset = (pagina - 1) * limite;

  conexao.query('SELECT COUNT(*) AS total FROM discos', (erro, resultadoContagem) => {
    if (erro) {
      return res.status(500).json({ erro: 'Erro ao buscar discos.' });
    }

    const total = resultadoContagem[0].total;

    conexao.query('SELECT * FROM discos LIMIT ? OFFSET ?', [limite, offset], (erro, discos) => {
      if (erro) {
        return res.status(500).json({ erro: 'Erro ao buscar discos.' });
      }

      res.json({
        discos,
        paginaAtual: pagina,
        totalPaginas: Math.ceil(total / limite),
        totalRegistros: total
      });
    });
  });
};

const buscarPorId = (req, res) => {
  const { id } = req.params;

  conexao.query('SELECT * FROM discos WHERE id = ?', [id], (erro, resultado) => {
    if (erro) {
      return res.status(500).json({ erro: 'Erro ao buscar disco.' });
    }
    if (resultado.length === 0) {
      return res.status(404).json({ erro: 'Disco nao encontrado.' });
    }
    res.json(resultado[0]);
  });
};

const criar = (req, res) => {
  const { titulo, artista, genero, ano_lancamento, gravadora, estado_conservacao } = req.body;

  if (!titulo || !titulo.trim()) {
    return res.status(400).json({ erro: 'O campo titulo e obrigatorio.' });
  }
  if (!artista || !artista.trim()) {
    return res.status(400).json({ erro: 'O campo artista e obrigatorio.' });
  }
  if (ano_lancamento && (isNaN(ano_lancamento) || ano_lancamento < 1900 || ano_lancamento > new Date().getFullYear())) {
    return res.status(400).json({ erro: 'Ano de lancamento invalido.' });
  }

  const valoresValidos = ['novo', 'excelente', 'bom', 'regular', 'ruim'];
  if (estado_conservacao && !valoresValidos.includes(estado_conservacao)) {
    return res.status(400).json({ erro: 'Estado de conservacao invalido.' });
  }

  const novoDisco = {
    titulo: titulo.trim(),
    artista: artista.trim(),
    genero: genero ? genero.trim() : null,
    ano_lancamento: ano_lancamento || null,
    gravadora: gravadora ? gravadora.trim() : null,
    estado_conservacao: estado_conservacao || 'bom'
  };

  conexao.query('INSERT INTO discos SET ?', novoDisco, (erro, resultado) => {
    if (erro) {
      return res.status(500).json({ erro: 'Erro ao cadastrar disco.' });
    }
    res.status(201).json({ id: resultado.insertId, ...novoDisco });
  });
};

const atualizar = (req, res) => {
  const { id } = req.params;
  const { titulo, artista, genero, ano_lancamento, gravadora, estado_conservacao } = req.body;

  if (!titulo || !titulo.trim()) {
    return res.status(400).json({ erro: 'O campo titulo e obrigatorio.' });
  }
  if (!artista || !artista.trim()) {
    return res.status(400).json({ erro: 'O campo artista e obrigatorio.' });
  }
  if (ano_lancamento && (isNaN(ano_lancamento) || ano_lancamento < 1900 || ano_lancamento > new Date().getFullYear())) {
    return res.status(400).json({ erro: 'Ano de lancamento invalido.' });
  }

  const valoresValidos = ['novo', 'excelente', 'bom', 'regular', 'ruim'];
  if (estado_conservacao && !valoresValidos.includes(estado_conservacao)) {
    return res.status(400).json({ erro: 'Estado de conservacao invalido.' });
  }

  const discoAtualizado = {
    titulo: titulo.trim(),
    artista: artista.trim(),
    genero: genero ? genero.trim() : null,
    ano_lancamento: ano_lancamento || null,
    gravadora: gravadora ? gravadora.trim() : null,
    estado_conservacao: estado_conservacao || 'bom'
  };

  conexao.query('UPDATE discos SET ? WHERE id = ?', [discoAtualizado, id], (erro, resultado) => {
    if (erro) {
      return res.status(500).json({ erro: 'Erro ao atualizar disco.' });
    }
    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: 'Disco nao encontrado.' });
    }
    res.json({ id: parseInt(id), ...discoAtualizado });
  });
};

const deletar = (req, res) => {
  const { id } = req.params;

  conexao.query('DELETE FROM discos WHERE id = ?', [id], (erro, resultado) => {
    if (erro) {
      return res.status(500).json({ erro: 'Erro ao deletar disco.' });
    }
    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: 'Disco nao encontrado.' });
    }
    res.json({ mensagem: 'Disco removido com sucesso.' });
  });
};

module.exports = { listarTodos, buscarPorId, criar, atualizar, deletar };
