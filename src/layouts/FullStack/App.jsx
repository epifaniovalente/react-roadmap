import { useEffect, useState } from 'react';
import api from './services/api';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader } from 'lucide-react';
// import { FaSpinner } from 'react-icons/fa';

export default function App() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [editandoId, setEditandoId] = useState(null);

  const validarForm = z.object({
    nome: z
      .string()
      .min(4, { message: 'Nome deve ter pelo menos 4 caracteres' }),
    preco: z
      .number()
      .positive()
      .min(900, { message: 'Nome deve ter pelo menos 4 caracteres, positivo' }),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(validarForm) });

  // const addProduto = (dados) => {
  // };
  //Cadastrar Produtos
  async function addProduto(dados) {
    setEnviando(true);
    // console.log(dados);
    if (editandoId) {
      const prodUpdate = await api.put(`/produtos/${editandoId}`, dados);
      setMessage(prodUpdate.status);
      verProdutos();
      setEditandoId(null);
      setEnviando(false);

      return;
    }

    const produto = await api.post('/produtos', dados);
    setMessage(produto.statusText);
    verProdutos();
    setEnviando(false);
    setEditandoId(null);
  }

  //Deletar Produtos
  async function remover(id) {
    const produto = await api.delete(`/produtos/${id}`);
    setMessage(produto.statusText);
    verProdutos();
  }

  //Editar Produtos
  async function editarPoduto(produtoId) {
    setEditandoId(produtoId);
    console.log(produtoId);
  }

  async function verProdutos() {
    setLoading(true);

    const lista = await api('/produtos');
    setProdutos(lista.data);
    setLoading(false);
  }

  useEffect(() => {
    verProdutos();
  }, []);

  return (
    <main className="bg-slate-950 relative">
      <header className="flex justify-between p-4 text-slate-50 border-b border-gray-800">
        <h1>Gestão de Produtos</h1>
        <nav>
          <button type="button">Sair</button>
        </nav>
      </header>

      {/* <FaSpinner className="animate-spin text-green-400"/> */}

      {message && (
        <span className="bg-green-900 text-green-400 px-4 py-2 animate-pulse rounded-xl text-center ease-in-out duration-300 transition-all absolute right-4 top-8">
          {message}
        </span>
      )}
      <section className="max-w-4xl mx-auto min-h-screen flex flex-col gap-3">
        <h2 className="flex items-center justify-around text-cyan-700 font-bold text-lg gap-3">
          Lista de Produtos
          <span className="text-gray-500 text-sm font-normal">
            {produtos.length} encontrados
          </span>
        </h2>
        {loading && (
          <span className="animate-pulse text-green-300 ease-in-out duration-300">
            A carregar...
          </span>
        )}

        <form
          action=""
          onSubmit={handleSubmit(addProduto)}
          className="flex flex-col gap-4 w-2xs p-4 rounded-xl border border-cyan-200"
        >
          <div className="flex flex-col gap-1">
            <label htmlFor="nome" className="flex text-xs text-cyan-900 ml-4">
              Nome do produto
            </label>
            <input
              type="text"
              {...register('nome')}
              name="nome"
              id="nome"
              className="outline-none border border-gray-300 p-2 text-gray-600 rounded-2xl bg-transparent backdrop-blur-2xl"
            />
            <span className="text-red-400 text-xs">{errors.nome?.message}</span>
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="preco" className="flex text-xs text-cyan-900 ml-4">
              Preço
            </label>
            <input
              type="number"
              {...register('preco', { valueAsNumber: true })}
              name="preco"
              id="preco"
              className="outline-none border border-gray-300 p-2 text-gray-600 rounded-2xl bg-transparent backdrop-blur-2xl"
            />
            <span className="text-red-400 text-xs">
              {errors.preco?.message}
            </span>
          </div>
          <button
            type={enviando ? 'button' : 'submit'}
            disabled={enviando ? true : false}
            className="p-2 rounded-full flex items-center justify-center text-cyan-400 bg-cyan-950 cursor-pointer active:scale-90 ease-in-out duration-300"
          >
            {enviando ? (
              <Loader className="text-cyan-500 animate-spin ease-in-out duration-500 transition-all" />
            ) : editandoId ? (
              'Atualizar'
            ) : (
              'Add produto'
            )}
          </button>
        </form>
        {produtos.length < 1 ? (
          <span className="w-fit mx-auto flex-0 py-2 px-4 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center border border-gray-300">
            Lista vázia
          </span>
        ) : (
          <section className="flex gap-2 overflow-x-auto w-2xl h-fit backdrop-blur-2xl bg-transparent rounded-2xl p-3">
            {produtos.map((produto) => (
              <article
                key={produto.id}
                className="flex flex-col gap-1 shadow bg-slate-900 h-fit rounded-xl p-2 text-slate-500"
              >
                <p className="text-nowrap">{produto.nome}</p>
                <span className="text-green-400 text-nowrap">
                  {produto.preco} Akz
                </span>
                <button
                  type="button"
                  onClick={() => editarPoduto(produto.id)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-xl cursor-pointer"
                >
                  Editar
                </button>
                <button
                  onClick={() => remover(produto.id)}
                  type="button"
                  className="bg-red-600 text-white px-4 py-2 rounded-xl cursor-pointer"
                >
                  Remover
                </button>
              </article>
            ))}
          </section>
        )}
      </section>
    </main>
  );
}
