import { create } from 'zustand';
import { loginAPI } from '../service/loginAPI';
import { storage } from '../store/storage';

const useAuthStore = create((set) => ({
  usuario: null,
  loading: true,

  // ========= LOGIN =======
  login: (data)=> {
    set({
      usuario:data.usuario,
    });
  },

  // ========== LOGOUT ========
  logout: async () => {
    try {
      storage.limparSessao();
    } finally {
      set({ usuario: null });
    }
  },

  // ======= CARREGAR SESSAO ======
  carregarSessao: async () => {
    try {
      set({ loading: true });
      const { token, usuario } = storage.carregarSessao();
      set({ usuario: usuario });
    } catch {
      set({ usuario: null });
    } finally {
      set({ loading: false });
    }
  },
}));

export default useAuthStore;
