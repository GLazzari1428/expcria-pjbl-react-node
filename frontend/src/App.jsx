import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Cabecalho from './componentes/Cabecalho';
import Rodape from './componentes/Rodape';
import ListaDiscos from './paginas/ListaDiscos';
import FormularioDiscos from './paginas/FormularioDiscos';
import DetalhesDiscos from './paginas/DetalhesDiscos';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Cabecalho />
        <main className="conteudo-principal">
          <Routes>
            <Route path="/" element={<ListaDiscos />} />
            <Route path="/novo" element={<FormularioDiscos />} />
            <Route path="/editar/:id" element={<FormularioDiscos />} />
            <Route path="/disco/:id" element={<DetalhesDiscos />} />
          </Routes>
        </main>
        <Rodape />
      </div>
    </BrowserRouter>
  );
}

export default App;
