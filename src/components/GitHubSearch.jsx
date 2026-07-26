import { useEffect, useState } from 'react';

export const GitHubSearch = () => {
  const [termo, setTermo] = useState('');
  const [search, setSearch] = useState('');
  const [usuario, setUsuario] = useState(null);
  const [erro, setErro] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const requisicao = await fetch(`https://api.github.com/users/${search}`);
        if (!requisicao) throw new Error('Usuário não encontrado');

        const resultado = await requisicao.json();
        setUsuario(resultado);
      } catch (error) {
        setErro(error);
      } finally {
        setLoading(false);
      }
    }
    if (search) {
      fetchData();
    }
  },[search]);

  if (erro) {
    return <p className="text-red-500">Erro: {erro.message}</p>;
  }
  

  return (
    <section className="w-md m-auto mt-4 rounded-4 p-4 bg-slate-800 text-white flex flex-col gap-4">
      <input
        type="text"
        name="termo"
        value={termo}
        onChange={(e) => setTermo(e.target.value)}
        id="termo"
        className="bg-slate-600 text-white placeholder:text-slate-400 border border-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 p-2 rounded-sm "
        placeholder="Buscar usuários..."
      />
      <button
        type="button"
        onClick={() => setSearch(termo)}
        className="bg-blue-500 font-bold text-sm p-2 rounded-sm"
      >
        Buscar Usuário
      </button>

{usuario && (
  <ul className="flex flex-col gap-2">
    <li>Nome: {usuario.name}</li>
    <li>Login: {usuario.login}</li>
    <li>Bio: {usuario.public_repos}</li>
  </ul>
)}

{loading &&(
  <p className="text-blue-400 animate-pulse text-center font-semibold">
    Carregando...
    </p>
)
  }

    </section>
  );
};
