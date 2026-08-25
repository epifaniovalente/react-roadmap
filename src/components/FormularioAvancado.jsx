import { useForm } from 'react-hook-form';
import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import useAuthStore from '../store/useAuthStore';
import { LogOut, Mail, UserCheck } from 'lucide-react';
import { storage } from '../store/storege';
import { Link } from 'react-router-dom';


export default function FormularioAvancado() {
const {id, usuario, email, fazerLogout}= useAuthStore()
  const schema = z.object({
    nome: z
      .string()
      .min(3, { message: 'O nome deve ter no mínimo 3 caracteres' }),
    email: z.string().email({ message: 'Email inválido' }),
    idade: z
      .number()
      .min(18, { message: 'Você deve ter no mínimo 18 anos' })
      .max(65, { message: 'Você deve ter no máximo 65 anos' }),
    senha: z
      .string()
      .min(6, { message: 'A senha deve ter no mínimo 6 caracteres' })
      .max(20, { message: 'A senha deve ter no máximo 20 caracteres' }),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = (data) => {
    console.log('Dados Enviados', data);
    alert('Formulário enviado com sucesso!');
  };

  function logOut() {
    storage.limparSessao();
    fazerLogout();
  }

  return (
    <section className="w-full p-4 flex flex-col items-center justify-center gap-4">
      <article className="bg-white rounded-2xl flex justify-between items-center text-gray-900 text-sm p-3 ring ring-green-600 w-full">
        {usuario ? (
          <span className="flex items-center">
            {id}
            <UserCheck />
            {usuario}
          </span>
        ):(
          <span>Visitante</span>
        )}

        {email && (
          <span className="flex items-center">
            <Mail />
            {email}
          </span>
        )}

{usuario ? (
        <button
          type="button"
          onClick={() => logOut()}
          className="flex items-center text-red-500 font-medium"
        >
          <LogOut />
          Sair
        </button>):(
          <button type="button" className="flex items-center p-1 text-blue-600 font-medium">
            Entrar
          </button>
        )}
      </article>
      <form
        onSubmit={handleSubmit(onSubmit)}
        action=""
        method="post"
        className="max-w-sm p-4 shadow-md rounded flex flex-col gap-2"
        autoComplete="off"
      >
        <h2 className="text-xl font-bold text-green-600">
          Formulario Avançado - Zod
        </h2>
        <div className="flex flex-col gap-2">
          <label htmlFor="nome" className="font-medium text-xs text-green-900">
            Nome
          </label>
          <input
            {...register('nome')}
            type="text"
            name="nome"
            id="nome"
            className="border border-gray-300 rounded p-2 outline-none"
          />
          <span className="text-red-500 text-xs">{errors.nome?.message}</span>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="nome" className="font-medium text-xs text-green-900">
            Email
          </label>
          <input
            {...register('email')}
            type="text"
            name="email"
            id="email"
            className="border border-gray-300 rounded p-2 outline-none"
          />
          <span className="text-red-500 text-xs">{errors.email?.message}</span>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="nome" className="font-medium text-xs text-green-900">
            Idade
          </label>
          <input
            {...register('idade', { valueAsNumber: true })}
            type="number"
            name="idade"
            id="idade"
            className="border border-gray-300 rounded p-2 outline-none"
          />
          <span className="text-red-500 text-xs">{errors.idade?.message}</span>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="nome" className="font-medium text-xs text-green-900">
            Senha
          </label>
          <input
            {...register('senha')}
            type="password"
            name="senha"
            id="senha"
            className="border border-gray-300 rounded p-2 outline-none"
          />
          <span className="text-red-500 text-xs">{errors.senha?.message}</span>
        </div>
        <button
          type="submit"
          className="bg-green-500 rounded text-white font-medium text-sm mt-4 cursor-pointer py-2 transition-all duration-300 hover:bg-green-600"
        >
          Cadastrar
        </button>
      </form>

{/* Card */}


    </section>
  );
}
