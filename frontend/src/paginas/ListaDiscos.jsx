import { useState, useEffect } from 'react';
import { buscarDiscos, deletarDisco } from '../servicos/api';
import CartaoDisco from '../componentes/CartaoDisco';
import Paginacao from '../componentes/Paginacao';
import MensagemErro from '../componentes/MensagemErro';

function ListaDiscos() {
  const [discos, setDiscos] = useState([]);
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  const carregar = async (pagina) => {
    setCarregando(true);
    setErro('');
    try {
      const dados = await buscarDiscos(pagina, 12);
      setDiscos(dados.discos);
      setPaginaAtual(dados.paginaAtual);
      setTotalPaginas(dados.totalPaginas);
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregar(paginaAtual);
  }, [paginaAtual]);

  const confirmarExclusao = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este disco?')) return;

    try {
      await deletarDisco(id);
      setSucesso('Disco removido com sucesso.');
      setErro('');
      carregar(paginaAtual);
    } catch (e) {
      setErro(e.message);
      setSucesso('');
    }
  };

  return (
    <div className="pagina-lista">
      <h2 className="pagina-titulo">Meus Discos de Vinil</h2>

      <MensagemErro mensagem={erro} tipo="erro" />
      <MensagemErro mensagem={sucesso} tipo="sucesso" />

      {carregando ? (
        <p className="carregando">Carregando...</p>
      ) : discos.length === 0 ? (
        <p className="lista-vazia">Nenhum disco cadastrado.</p>
      ) : (
        <div className="grade-discos">
          {discos.map((disco) => (
            <CartaoDisco key={disco.id} disco={disco} aoExcluir={confirmarExclusao} />
          ))}
        </div>
      )}

      <Paginacao
        paginaAtual={paginaAtual}
        totalPaginas={totalPaginas}
        aoMudarPagina={setPaginaAtual}
      />
    </div>
  );
}

export default ListaDiscos;
