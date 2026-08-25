import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import z from 'zod';
import api from '../api/api';
import { useState } from 'react';

export default function Authentication() {

  const [message, setMesage]=useState('')

  const verificacao = z.object({
    nome: z.string().min(4,{ message: 'Email inválido' }),
    email: z.email({ message: 'Email inválido' }),
    idade: z.number().min(1, { message: 'Deve ter pelo menos 1 numero' }),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(verificacao) });

  
  async function submeter(dados) {
    
    const result = await api.post('/usuarios',dados)
    
    setMesage(result.statusText)

    alert("cadastrado")
  }
  
  return (
    <section className="w-full flex items-center justify-center">
      {message&&(
        <span className="text-green-500">
          {message}
        </span>
      )}
      <form
        onSubmit={handleSubmit(submeter)}
        action=""
        method="post"
        className="w-sm p-4 shadow-md rounded flex flex-col gap-2 bg-slate-800 text-white"
      >
        <h2 className="text-xl font-bold text-cyan-500">
          Authentication
          </h2>
        <div className="flex flex-col gap-2">
          <label htmlFor="nome" className="text-xs font-medium">
            Nome
          </label>
          <input
            {...register('nome')}
            type="text"
            name="nome"
            id="nome"
            className="border border-gray-300 rounded p-2 outline-none bg-slate-600 text-white placeholder:text-slate-400"
          />
          <span className="text-xs text-red-500">{errors.nome?.message}</span>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-xs font-medium">
            Email
          </label>
          <input
            {...register('email')}
            type="email"
            name="email"
            id="email"
            className="border border-gray-300 rounded p-2 outline-none bg-slate-600 text-white placeholder:text-slate-400"
          />
          <span className="text-xs text-red-500">
            {errors.email?.message}
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="senha" className="text-xs font-medium">
            Idade
          </label>
          <input
            {...register('idade',{ valueAsNumber: true })}
            type="number"
            name="idade"
            id="idade"
            className="border border-gray-300 rounded p-2 outline-none bg-slate-600 text-white placeholder:text-slate-400 appearance-none"
          />
          <span className="text-xs text-red-500">{errors.idade?.message}</span>
        </div>
        <button
          type="submit"
          className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded mt-4"
        >
          Entrar
        </button>
      </form>
    </section>
  );
}
