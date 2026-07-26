import { useEffect, useState } from 'react';

export default function UserProfile() {
  const [usuarios, setUsuarios] = useState(null);
  const [erro, setErro] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function BucasUsuarios() {
      try {
        setCarregando(true);
        const resposta = await fetch('https://api.github.com/users/octocat');
        if (!resposta.ok) throw new Error('Erro ao buscar usuarios...');

        const resultado = await resposta.json();
        setUsuarios(resultado);
      } catch (error) {
        setErro('Houve algum erro: ', error);
      } finally {
        setCarregando(false);
      }
    }
    BucasUsuarios();
  }, []);
  if (erro) return <div className="p-4 text-red-400">Erro: {erro}</div>;
  if (carregando) {
    return <div className="text-green-500 text-center font-semibold">Carregando...</div>;
  }
  return (
    <section className=" m-auto mt-4 p-6 bg-slate-800 rounded-xl border border-slate-700 max-w-sm text-white">
      <img
        src={usuarios.avatar_url}
        alt={usuarios.name}
        className="w-20 h-20 rounded-full mb-4"
      />
      <h2 className="text-xl font-bold">{usuarios.name}</h2>
      <p className="text-slate-400 text-sm">@{usuarios.login}</p>
      <p className="mt-2 text-slate-300">{usuarios.bio}</p>
      <div className="mt-4 text-xs text-sky-400 font-semibold">
        Repositórios Públicos: {usuarios.public_repos}
      </div>
    </section>
  );
}
