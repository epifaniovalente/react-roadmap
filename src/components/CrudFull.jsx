import { Trash } from 'lucide-react';

import { ErrorBoundary } from "./ErrorBoundary";
import { useEffect, useState } from 'react';
import Loader10 from '../layouts/loaders/Loader10';
import api from '../api/api';
import { Login } from '../pages/Login';

export default function CrudFull() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(false);

  async function getUsers() {
    setLoading(true);
    const lista = await api.get('/usuarios');
    setUsuarios(lista.data);
    setLoading(false);
  }
  
  async function deletar(id) {
    await api.delete(`/usuarios/${id}`);
    getUsers()
  }
  useEffect(() => {
    getUsers();
  }, []);

  return (
    <ErrorBoundary>
    <section className="max-w-4xl mx-auto flex flex-col gap-4 justify-center">
      {loading && <Loader10 />}
      {usuarios.length <1 && (<span className="text-gray-500">Lista vazia</span>)}
      <Login/>

      {/* Card de exibição de usuarios */}
      {usuarios.map((usuario) => (
        <article
          key={usuario.id}
          className="text-gray-500 items-center grid grid-cols-3 gap-1 bg-gray-800 p-2 rounded-2xl shrink-0 max-w-fit"
        >
          <span className="p-2 rounded-full bg-gray-800 text-green-400 w-8 h-8 flex justify-center items-center border border-green-400">
            {usuario.id}
          </span>
          <div>
            <p className="text-sm text-gray-200">{usuario.nome}</p>
            <code className="text-xs text-gray-500">{usuario.email}</code>
          </div>
          <p className="text-xs text-gray-400">{usuario.idade}</p>

          <button
            onClick={()=>deletar(usuario.id)}
            type="button"
            className="text-red-500 text-sm col-span-3 bg-red-200 p-3 rounded-2xl flex justify-center cursor-pointer active:scale-95 ease-in-out duration-300 transition-all hover:opacity-90"
          >
            <Trash />
          </button>
        </article>
      ))}
      
    </section>
    </ErrorBoundary>
  );
}
