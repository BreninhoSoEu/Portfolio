import { BrowserRouter, Route, Routes } from 'react-router';
import './App.css';
import Inicio from './paginas/Inicio/Inicio';
import SobreMim from './paginas/SobreMim/SobreMim';
import Menu from './Componentes/Menu/Menu';
import Rodapé from './Componentes/Rodape/Rodape';
import PaginaPadrao from './Componentes/PaginaPadrao/PaginaPadrao';


const App = () => {
  return (
    <BrowserRouter>
     <Menu />
      <Routes>
        <Route path='/' element = {<PaginaPadrao />}>
          <Route index element={<Inicio />} />
          <Route path="/SobreMim" element={<SobreMim />} />
        </Route>
        <Route path="*" element={<h1>Página não encontrada</h1>} />
      </Routes>
      <Rodapé />
    </BrowserRouter>
  );
}

export default App;