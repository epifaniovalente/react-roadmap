import { NavLink, Route, Routes } from 'react-router-dom';
import { Home } from './pages/Home';
import { Contacto } from './pages/Contacto';
import { Sobre } from './pages/Sobre';
import { Login } from './pages/Login';
import { Background } from './pages/Background';
import Usuarios from './components/Uusuarios';
import PostsQuery from './components/PostsQuery';
import FormularioAvancado from './components/FormularioAvancado';
import CrudFull from './components/CrudFull';
import { Produto } from './components/Produtos';
import { AppRoutes } from './routes/AppRoutes';


function App() {

  return (
    <>
      <header className="w-full p-4 bg-slate-800 text-white flex justify-between items-center">
        <h1 className="text-2xl font-bold text-cyan-400">React_Roadmap</h1>


        <nav className="flex gap-4 font-medium text-xs">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/Sobre">Sobre</NavLink>
          <NavLink to="/Contacto">Contacto</NavLink>
          <NavLink to="/Login">Login</NavLink>
          <NavLink to="/Usuarios">Users-Zustand</NavLink>
          <NavLink to="/PostsQuery">Posts-ReactQuery</NavLink>
          <NavLink to="/Formulario">Formulário</NavLink>
          <NavLink to="/Background">Background</NavLink>
          <NavLink to="/crud">CrudFull</NavLink>
          <NavLink to="/produtos">Produtos</NavLink>
        </nav>
      </header>


      

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Sobre" element={<Sobre />} />
         {/* <Route path="/Contacto" element={<Contacto />} />  */}
        {/* <Route path="/Login" element={<Login />} /> */}
        <Route path="/Usuarios" element={<Usuarios />} />
        <Route path="/PostsQuery" element={<PostsQuery />} />
        <Route path="/Formulario" element={<FormularioAvancado />} />
        <Route path="/Background" element={<Background/>}/>
        {/* <Route path="/Crud" element={<CrudFull/>}/> */}
        {/* <Route path="/produtos" element={<Produto/>}/> */}
      </Routes>

      <AppRoutes/>
    </>
  );
}

export default App;
