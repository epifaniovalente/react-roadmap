import axios from 'axios';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ErrorBoundary } from './ErrorBoundary';
import UserProfile from './UserProfile';
// import api from '../api/api';

export default function Usuarios() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState();

  useEffect(() => {
    // const BuscarUsuarios = async () => {
    // try {
    //   const resposta = await fetch(
    //     'https://jsonplaceholder.typicode.com/users'
    //   );
    //   if (!resposta.ok) throw new Error('Erro na ligação...');

    //   const dados = await resposta.json();
    //   setUsers(dados.slice(0, 6));
    // } catch (error) {
    //   setErro(error.message);
    // } finally {
    //   setLoading(false);
    // }
    // };

    const buscarDadosAPI = async () => {
      try {
        const resposta = await axios.get(
          'https://jsonplaceholder.typicode.com/users'
        );
        setUsers(resposta.data.slice(0, 6));
      } catch (error) {
        setErro(error.message);
      } finally {
        setLoading(false);
      }
    };

    buscarDadosAPI();
    // BuscarUsuarios();

    // async function verUsers() {
    //   const dados = await api.get('/usuarios')
    //   setUsers(dados.data)
    // }

    // verUsers()

  }, []);

  if (loading) {
    return (
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 1, repeat: Infinity }}
        className={`w-14 h-14 border-8 rounded-full border-green-500 border-t-transparent `}
      ></motion.div>
    );
  }
  if (erro) {
    return (
      <p className="text-red-500 font-bold text-center underline">
        Erro: {erro}
      </p>
    );
  }

  return (
    <section>
      <h1>Usuarios Cadastrados</h1>
      <ul>
        {users.length > 0 ? (
          users.map((user) => (
            <li key={user.id}>
              {user.name} - {user.email}
            </li>
          ))
        ) : (
          <li>Nenhum usuário encontrado.</li>
        )}
      </ul>
      <ErrorBoundary>
        <UserProfile />
      </ErrorBoundary>
    </section>
  );
}
