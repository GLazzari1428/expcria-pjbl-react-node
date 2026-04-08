import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { buscarDiscoPorId } from '../servicos/api';
import MensagemErro from '../componentes/MensagemErro';

function DetalhesDiscos() {
  const { id } = useParams();
  const navegar = useNavigate();
  const [disco, setDisco] = useState(null);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(true);

  const etiquetaEstado = {
    novo: 'Novo',
    excelente: 'Excelente',
    bom: 'Bom',
    regular: 'Regular',
    ruim: 'Ruim'
  };

  useEffect(() => {
    buscarDiscoPorId(id)
      .then((dados) => {
        setDisco(dados);
        setCarregando(false);
      })
      .catch((e) => {
        setErro(e.message);
        setCarregando(false);
      });
  }, [id]);

  if (carregando) return <p className="carregando">Carregando...</p>;

  return (
    <div className="pagina-detalhes">
      <MensagemErro mensagem={erro} tipo="erro" />

      {disco && (
        <div className="detalhes-conteudo">
          <h2 className="detalhes-titulo">{disco.titulo}</h2>

          <div className="detalhes-info">
            <div className="detalhes-campo">
              <span className="detalhes-rotulo">Artista</span>
              <span className="detalhes-valor">{disco.artista}</span>
            </div>
            <div className="detalhes-campo">
              <span className="detalhes-rotulo">Genero</span>
              <span className="detalhes-valor">{disco.genero || 'Nao informado'}</span>
            </div>
            <div className="detalhes-campo">
              <span className="detalhes-rotulo">Ano de Lancamento</span>
              <span className="detalhes-valor">{disco.ano_lancamento || 'Nao informado'}</span>
            </div>
            <div className="detalhes-campo">
              <span className="detalhes-rotulo">Gravadora</span>
              <span className="detalhes-valor">{disco.gravadora || 'Nao informada'}</span>
            </div>
            <div className="detalhes-campo">
              <span className="detalhes-rotulo">Estado de Conservacao</span>
              <span className={`detalhes-valor estado-${disco.estado_conservacao}`}>
                {etiquetaEstado[disco.estado_conservacao] || disco.estado_conservacao}
              </span>
            </div>
          </div>

          <div className="detalhes-acoes">
            <Link to={`/editar/${disco.id}`} className="botao botao-editar">Editar</Link>
            <button className="botao botao-voltar" onClick={() => navegar('/')}>Voltar</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DetalhesDiscos;
