import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { criarDisco, atualizarDisco, buscarDiscoPorId } from '../servicos/api';
import MensagemErro from '../componentes/MensagemErro';

function FormularioDiscos() {
  const { id } = useParams();
  const navegar = useNavigate();
  const editando = Boolean(id);

  const [formulario, setFormulario] = useState({
    titulo: '',
    artista: '',
    genero: '',
    ano_lancamento: '',
    gravadora: '',
    estado_conservacao: 'bom'
  });
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    if (editando) {
      buscarDiscoPorId(id)
        .then((disco) => {
          setFormulario({
            titulo: disco.titulo || '',
            artista: disco.artista || '',
            genero: disco.genero || '',
            ano_lancamento: disco.ano_lancamento || '',
            gravadora: disco.gravadora || '',
            estado_conservacao: disco.estado_conservacao || 'bom'
          });
        })
        .catch((e) => setErro(e.message));
    }
  }, [id, editando]);

  const aoAlterar = (e) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({ ...prev, [name]: value }));
  };

  const aoEnviar = async (e) => {
    e.preventDefault();
    setErro('');

    if (!formulario.titulo.trim()) {
      setErro('O titulo e obrigatorio.');
      return;
    }
    if (!formulario.artista.trim()) {
      setErro('O artista e obrigatorio.');
      return;
    }

    const dados = {
      ...formulario,
      ano_lancamento: formulario.ano_lancamento ? parseInt(formulario.ano_lancamento) : null
    };

    setEnviando(true);
    try {
      if (editando) {
        await atualizarDisco(id, dados);
      } else {
        await criarDisco(dados);
      }
      navegar('/');
    } catch (e) {
      setErro(e.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="pagina-formulario">
      <h2 className="pagina-titulo">{editando ? 'Editar Disco' : 'Novo Disco'}</h2>

      <MensagemErro mensagem={erro} tipo="erro" />

      <form onSubmit={aoEnviar} className="formulario">
        <div className="campo">
          <label htmlFor="titulo">Titulo</label>
          <input
            id="titulo"
            name="titulo"
            type="text"
            value={formulario.titulo}
            onChange={aoAlterar}
            placeholder="Ex: Abbey Road"
          />
        </div>

        <div className="campo">
          <label htmlFor="artista">Artista</label>
          <input
            id="artista"
            name="artista"
            type="text"
            value={formulario.artista}
            onChange={aoAlterar}
            placeholder="Ex: The Beatles"
          />
        </div>

        <div className="campo">
          <label htmlFor="genero">Genero</label>
          <input
            id="genero"
            name="genero"
            type="text"
            value={formulario.genero}
            onChange={aoAlterar}
            placeholder="Ex: Rock"
          />
        </div>

        <div className="campo">
          <label htmlFor="ano_lancamento">Ano de Lancamento</label>
          <input
            id="ano_lancamento"
            name="ano_lancamento"
            type="number"
            value={formulario.ano_lancamento}
            onChange={aoAlterar}
            placeholder="Ex: 1969"
          />
        </div>

        <div className="campo">
          <label htmlFor="gravadora">Gravadora</label>
          <input
            id="gravadora"
            name="gravadora"
            type="text"
            value={formulario.gravadora}
            onChange={aoAlterar}
            placeholder="Ex: Apple Records"
          />
        </div>

        <div className="campo">
          <label htmlFor="estado_conservacao">Estado de Conservacao</label>
          <select
            id="estado_conservacao"
            name="estado_conservacao"
            value={formulario.estado_conservacao}
            onChange={aoAlterar}
          >
            <option value="novo">Novo</option>
            <option value="excelente">Excelente</option>
            <option value="bom">Bom</option>
            <option value="regular">Regular</option>
            <option value="ruim">Ruim</option>
          </select>
        </div>

        <div className="formulario-acoes">
          <button type="submit" className="botao botao-salvar" disabled={enviando}>
            {enviando ? 'Salvando...' : 'Salvar'}
          </button>
          <button type="button" className="botao botao-cancelar" onClick={() => navegar('/')}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormularioDiscos;
