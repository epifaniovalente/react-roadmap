import { useState } from 'react';
import { Eye, EyeOff, ArrowRight, Laptop, XCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { CgSpinnerTwoAlt } from 'react-icons/cg';
import useAuthStore from '../auth/useAuthStore';
import { useLocation, useNavigate } from 'react-router-dom';
import { loginAPI } from '../service/loginAPI';


// Shared design tokens — same system as the other helpdesk screens.
const T = {
  ink: '#101828',
  inkSoft: '#1D2939',
  steel: '#1E3A5F',
  brass: '#B08D57',
  brassSoft: '#DCC9A3',
  bg: '#F7F8FA',
  surface: '#FFFFFF',
  border: '#E4E7EC',
  textPrimary: '#101828',
  textMuted: '#667085',
  danger: '#B4423D',
};

const inputStyle = {
  borderColor: T.border,
  color: T.textPrimary,
  backgroundColor: T.surface,
};

export const LoginPainel = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [erros, setErros] = useState({});
  const [infoGlobal, setInfoGlobal] = useState(null);
  const { login } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();

  const {
    register,
    formState: { isSubmitting },
    reset,
    handleSubmit,
  } = useForm();

  location.state?.from.pathname || '/';

  async function fazerLogin(data) {
    try {
      setCarregando(true);
      setErros({});
      console.log(data);

      const resposta = await loginAPI.post('auth/login', data);
      console.log(resposta.status);

      reset();
      navigate(location, {replace:true})
    } catch (error) {
      if (error.response) {
        const { data, status } = error.response;
        if (status === '400' && data.error) {
          const errrosFormated = {};
          (data,
            error.forEach((element) => {
              errrosFormated[element.campo] = element.message;
            }));
        } else {
          setInfoGlobal({
            type: 'error',
            message: data.error || 'Erro insperado no servidor.',
          });
        }
      } else {
        setInfoGlobal({
          type: 'error',
          message: 'Erro na conexão, verifique sua internet!',
        });
      }
    } finally {
      reset();
      setCarregando(false);
    }
  }

  return (
    <main
      className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* LADO ESQUERDO:  Painel INFORMATIVO */}
      <section
        className="hidden lg:flex flex-col justify-between p-10"
        style={{ backgroundColor: T.ink }}
      >
        <article className="flex items-center gap-2">
          <div
            className="w-7 h-7 flex items-center justify-center rounded-sm text-sm font-semibold"
            style={{ backgroundColor: T.brass, color: T.ink }}
          >
            H
          </div>
          <span
            className="text-sm tracking-widest uppercase font-semibold"
            style={{
              color: '#F7F8FA',
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            Helpdesk
          </span>
        </article>

        <article>
          <p
            className="text-2xl leading-snug max-w-sm"
            style={{
              color: '#F7F8FA',
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            Todos Chamados, recebidos e tratados em minutos — Sem esprea
            demorada.
          </p>
          <div
            className="h-px w-16 my-6"
            style={{ backgroundColor: T.brass }}
          />
          <Laptop className="text-white h-6 w-6" />
        </article>

        <p className="text-xs" style={{ color: '#8896A6' }}>
          © 2026 Helpdesk Suporte Técnico
        </p>
      </section>

      {/* LADO DIREITO: FORMULARIO DE AUTENTICAÇÂO */}
      <section
        className="flex items-center justify-center p-6"
        style={{ backgroundColor: T.bg }}
      >
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div
              className="w-7 h-7 flex items-center justify-center rounded-sm text-sm font-semibold"
              style={{ backgroundColor: T.brass, color: T.ink }}
            >
              H
            </div>
            <span
              className="text-sm tracking-widest uppercase font-semibold"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Helpdesk
            </span>
          </div>

          <h1
            className="text-2xl font-semibold"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              color: T.textPrimary,
            }}
          >
            Faça login e geri o seus chamados
          </h1>
          <p className="text-sm mt-1 mb-2" style={{ color: T.textMuted }}>
            Insere seu email corparativo e senha para continuar.
          </p>
          {infoGlobal && (
            <div
              className={`${infoGlobal.type === 'sucesso' ? 'bg-emerald-600 text-emerald-800' : 'bg-red-100 text-red-800'} p-1 font-medium text-xs flex items-center justify-between mb-2 `}
            >
              <p className="">{infoGlobal.message}</p>
              <XCircle
                size={15}
                onClick={() => setInfoGlobal(null)}
                className="cursor-pointer"
              />
            </div>
          )}

          <form
            onSubmit={handleSubmit(fazerLogin)}
            className="flex flex-col gap-4"
          >
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Email corporativo</label>
              <input
                type="email"
                {...register('email')}
                disabled={carregando}
                placeholder="seuemail@company.com"
                className="text-sm rounded-md px-3 py-2.5 border outline-none"
                style={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Senha</label>
                {/* <a
                  href="#"
                  className="text-xs font-medium"
                  style={{ color: T.steel }}
                >
                  esqueceu a senha?
                </a> */}
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('senha')}
                  disabled={carregando}
                  placeholder="digite sua senha"
                  className="text-sm rounded-md pl-3 pr-10 py-2.5 border outline-none w-full"
                  style={inputStyle}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: T.textMuted }}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium mt-2 cursor-pointer"
              style={{ backgroundColor: T.ink, color: '#F7F8FA' }}
            >
              {isSubmitting ? (
                <CgSpinnerTwoAlt className="animate-spin duration-300" size={15} />
              ) : (
                <span className="flex-1 flex items-center justify-center gap-2">
                  Entrar
                  <ArrowRight size={15} />
                </span>
              )}
            </button>
          </form>

          <div className="h-px my-6" style={{ backgroundColor: T.brassSoft }} />

          <p className="text-xs text-center" style={{ color: T.textMuted }}>
            Algum problema com seu trabalho? Contacta seu administrador.
          </p>
        </div>
      </section>
    </main>
  );
};
