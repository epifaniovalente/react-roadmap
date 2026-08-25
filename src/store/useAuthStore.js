import { create } from 'zustand';
// import { storage } from './storege';

const useAuthStore = create((set) => ({
  id: null,
  usuario: null,
  email: null,
  // tipoPerfil: null,

  //   AO MONTAR O APP CAREEGAMOS A SESSAO ANTERIOR

  fazerLogin: (data) =>
    set({ 
      id: data.id,
      usuario: data.nome,
      email: data.email,
    }),

  fazerLogout: () =>
    set({
      id: null,
      usuario: null,
      email: null,
    }),
}));

export default useAuthStore;
