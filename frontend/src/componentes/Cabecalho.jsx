import { Link } from 'react-router-dom';

function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="cabecalho-conteudo">
        <Link to="/" className="cabecalho-titulo">Colecao de Vinil</Link>
        <nav className="cabecalho-nav">
          <Link to="/" className="cabecalho-link">Inicio</Link>
          <Link to="/novo" className="cabecalho-link cabecalho-link-novo">Novo Disco</Link>
        </nav>
      </div>
      <p className="cabecalho-autor">Gustavo Tasca Lazzari</p>
    </header>
  );
}

export default Cabecalho;
