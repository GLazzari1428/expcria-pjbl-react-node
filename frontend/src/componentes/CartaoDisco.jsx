import { Link } from 'react-router-dom';

function CartaoDisco({ disco, aoExcluir }) {
  const etiquetaEstado = {
    novo: 'Novo',
    excelente: 'Excelente',
    bom: 'Bom',
    regular: 'Regular',
    ruim: 'Ruim'
  };

  return (
    <div className="cartao">
      <div className="cartao-topo">
        <span className={`cartao-estado estado-${disco.estado_conservacao}`}>
          {etiquetaEstado[disco.estado_conservacao] || disco.estado_conservacao}
        </span>
        {disco.ano_lancamento && (
          <span className="cartao-ano">{disco.ano_lancamento}</span>
        )}
      </div>
      <h3 className="cartao-titulo">{disco.titulo}</h3>
      <p className="cartao-artista">{disco.artista}</p>
      {disco.genero && <p className="cartao-genero">{disco.genero}</p>}
      <div className="cartao-acoes">
        <Link to={`/disco/${disco.id}`} className="botao botao-ver">Ver</Link>
        <Link to={`/editar/${disco.id}`} className="botao botao-editar">Editar</Link>
        <button onClick={() => aoExcluir(disco.id)} className="botao botao-excluir">Excluir</button>
      </div>
    </div>
  );
}

export default CartaoDisco;
