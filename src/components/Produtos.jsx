import { useEffect, useState } from 'react';
import produtosAPI from '../api/produtosAPI';
import { LogOut, Mail, UserCheck, XCircleIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import loginAPI from '../api/loginAPI';
import { storage } from '../store/storege';
import useAuthStore from '../store/useAuthStore';
import { useLocation, useNavigate } from 'react-router-dom';

export function Produto() {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [produtos, setProdutos] = useState([]);

  // Estados de Gerenciamento de Feedback
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({}); // Armazena erros do Zod { nome: '...', preco: '...'}
  const [globalMessage, setGlobalMessage] = useState(null); // Feedback de Sucesso ou Erro Geral

  async function submitProduto(e) {
    e.preventDefault();
    // Reset dos estados de feedback antes de iniciar a requisição
    setLoading(true);
    setFieldErrors({});
    setGlobalMessage(null);

    try {
      const response = await produtosAPI.post('/produtos', {
        nome,
        preco: Number(preco),
      });

      setGlobalMessage({
        type: 'sucesso',
        message: 'Produto cadastrado com sucesso!',
      });

      setNome('');
      setPreco('');
    } catch (error) {
      if (error.response) {
        const { status, data } = error.response;

        if (status === 400 && data.erros) {
          const errosMap = {};
          data.erros.forEach((item) => {
            errosMap[item.campo] = item.message;
          });
          setFieldErrors(errosMap);
        } else {
          setGlobalMessage({
            type: 'error',
            message: data.message || 'Erro no servidor inesperado',
          });
        }
      } else {
        setGlobalMessage({
          type: 'error',
          message: 'Falha na conexao, verifique sua internet!',
        });
        //  setTimeout(() => {
        //   setGlobalMessage(null)
        //  }, 1000);
      }
    } finally {
      setLoading(false);
    }
  }

  //BUSCAR PRODUTOS

  useEffect(() => {
    async function readProdutos() {
      const produtosList = await produtosAPI.get('/produtos');

      setProdutos(produtosList.data);
    }
    readProdutos();
  }, [loading]);

  // DADOS DE LOGIN

  const [carregando, setCarregando] = useState(false);
  const [reqErros, setReqErros] = useState({});
  const [globalInfo, setGlobalInfo] = useState(null);
  const { id, usuario, email, fazerLogin, fazerLogout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const destino = location.state?.from.pathname || '/crud';

  const { register, handleSubmit, reset, formState:{isSubmitting} } = useForm();

  useEffect(() => {
    function carregarDados() {
      const { token, usuario } = storage.obterSessao();

      if (token && usuario) {
        fazerLogin(usuario);
      }
    }

    carregarDados();
  }, []);

  // FUNÇÂO DE LOGIN
  async function handleLogin(dados) {
    try {
      console.log(dados);
      setCarregando(true);
      setReqErros({});

      const response = await loginAPI.post('/auth/login', dados);

      fazerLogin(response.data.usuario);
      storage.salvarSessao(response.data.usuario, response.data.token);
      setGlobalInfo({
        type: 'sucesso',
        message: 'Acesso de login permitido',
      });
      reset();
      navigate(destino, { replace: true });
    } catch (error) {
      if (error.response) {
        const { status, data } = error.response;
        if (status === 400 && data.erros) {
          const errosFomated = {};
          data.erros.forEach((element) => {
            errosFomated[element.campo] = element.message;
          });
          setReqErros(errosFomated);
        } else {
          setGlobalInfo({
            type: 'error',
            message: data.error || 'Erro no servidor',
          });
        }
      } else {
        setGlobalInfo({
          type: 'error',
          message: 'Erro na conexão!',
        });
      }
      reset();
    } finally {
      setCarregando(false);
      reset();
    }
  }

  // FUNCÂO DE LOGOUT

  function logOut() {
    storage.limparSessao();
    fazerLogout();
  }

  return (
    <main className="flex flex-col gap-5 max-w-4xl mx-auto bg-gray-50">
      <article className="bg-white rounded-2xl flex justify-between items-center text-gray-900 text-sm p-3">
        {usuario && (
          <span className="flex items-center">
            <UserCheck />
            {usuario}
          </span>
        )}

        {email && (
          <span className="flex items-center">
            <Mail />
            {email}
          </span>
        )}

        <button
          type="button"
          onClick={() => logOut()}
          className="flex items-center text-red-500 font-medium"
        >
          <LogOut />
          Sair
        </button>
      </article>
      <div className="max-w-md mx-auto p-6 bg-slate-900 text-white rounded-xl shadow-xl">
        <h2 className="text-xl font-bold mb-4">
          Novo Produto -{' '}
          <span className="text-sm text-green-800 opacity-80 font-mono">
            {produtos.length}
          </span>
        </h2>
        {/* Banner de Feedback Global (Sucesso ou Erro Crítico) */}
        {globalMessage && (
          <div
            className={`p-2 mb-4 rounded-lg text-xs font-medium animate-pulse ease-in-out flex justify-between items-center ${
              globalMessage.type === 'sucesso'
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
            }`}
          >
            {globalMessage.message}{' '}
            <button type="button" onClick={() => setGlobalMessage(null)}>
              <XCircleIcon />
            </button>
          </div>
        )}
        <form onSubmit={submitProduto} className="space-y-4">
          {/* Campo Nome com Inline Error */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Nome do Produto
            </label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              disabled={loading}
              className={`w-full px-3 py-2 bg-slate-800 rounded-lg border text-white transition focus:outline-none ${
                fieldErrors.nome
                  ? 'border-rose-500'
                  : 'border-slate-700 focus:border-indigo-500'
              }`}
            />
            {fieldErrors.nome && (
              <span className="text-xs text-rose-400 mt-1 block">
                {fieldErrors.nome}
              </span>
            )}
          </div>
          {/* Campo Preço com Inline Error */}
          <div>
            <label className="block text-sm font-medium mb-1">Preço</label>
            <input
              type="number"
              value={preco}
              onChange={(e) => setPreco(e.target.value)}
              disabled={loading}
              className={`w-full px-3 py-2 bg-slate-800 rounded-lg border text-white transition focus:outline-none ${
                fieldErrors.preco
                  ? 'border-rose-500'
                  : 'border-slate-700 focus:border-indigo-500'
              }`}
            />
            {fieldErrors.preco && (
              <span className="text-xs text-rose-400 mt-1 block">
                {fieldErrors.preco}
              </span>
            )}
          </div>
          {/* Botão com Estado de Loading e Optimistic Feedback */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900/50 font-semibold rounded-lg transition flex justify-center items-center gap-2"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Salvando...</span>
              </>
            ) : (
              'Cadastrar Produto'
            )}
          </button>
        </form>
        {/* =========== FORMULARIO DE LOGIN =========== */}
        <form onSubmit={handleSubmit(handleLogin)} className="space-y-4 mt-6">
        
          {/* Banner de Feedback Global (Sucesso ou Erro Crítico) */}
          {globalInfo && (
            <div
              className={`p-2 mb-4 rounded-lg text-xs font-medium animate-pulse ease-in-out flex justify-between items-center ${
                globalInfo.type === 'sucesso'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
              }`}
            >
              {globalInfo.message}{' '}
              <button type="button" onClick={() => setGlobalInfo(null)}>
                <XCircleIcon />
              </button>
            </div>
          )}
          {/* Campo Nome com Inline Error */}
          <div>
            <label className="block text-sm font-medium mb-1">email</label>
            <input
              type="text"
              {...register('email')}
              disabled={carregando}
              className={`w-full px-3 py-2 bg-slate-800 rounded-lg border text-white transition focus:outline-none ${
                reqErros.email
                  ? 'border-rose-500'
                  : 'border-slate-700 focus:border-indigo-500'
              }`}
            />
            {reqErros.email && (
              <span className="text-xs text-rose-400 mt-1 block">
                {reqErros.email}
              </span>
            )}
          </div>
          {/* Campo Preço com Inline Error */}
          <div>
            <label className="block text-sm font-medium mb-1">Senha</label>
            <input
              type="password"
              {...register('senha')}
              disabled={carregando}
              className={`w-full px-3 py-2 bg-slate-800 rounded-lg border text-white transition focus:outline-none ${
                reqErros.senha
                  ? 'border-rose-500'
                  : 'border-slate-700 focus:border-indigo-500'
              }`}
            />
            {reqErros.senha && (
              <span className="text-xs text-rose-400 mt-1 block">
                {reqErros.senha}
              </span>
            )}
          </div>
          {/* Botão com Estado de Loading e Optimistic Feedback */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900/50 font-semibold rounded-lg transition flex justify-center items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Validando...</span>
              </>
            ) : (
              'Entrar'
            )}
          </button>
        </form>
      </div>
      
    </main>
  );
}
