function Paginacao({ paginaAtual, totalPaginas, aoMudarPagina }) {
  if (totalPaginas <= 1) return null;

  const paginas = [];
  for (let i = 1; i <= totalPaginas; i++) {
    paginas.push(i);
  }

  return (
    <div className="paginacao">
      <button
        className="paginacao-botao"
        onClick={() => aoMudarPagina(paginaAtual - 1)}
        disabled={paginaAtual <= 1}
      >
        Anterior
      </button>
      {paginas.map((p) => (
        <button
          key={p}
          className={`paginacao-numero ${p === paginaAtual ? 'paginacao-ativo' : ''}`}
          onClick={() => aoMudarPagina(p)}
        >
          {p}
        </button>
      ))}
      <button
        className="paginacao-botao"
        onClick={() => aoMudarPagina(paginaAtual + 1)}
        disabled={paginaAtual >= totalPaginas}
      >
        Proximo
      </button>
    </div>
  );
}

export default Paginacao;
