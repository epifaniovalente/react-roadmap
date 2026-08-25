const TOKEN_KEY = '@App:token';
const USER_KEY = '@App:user';

export const storage = {
  salavarSessao(usuario, token) {
    localStorage.setItem(USER_KEY, JSON.stringify(usuario));
    localStorage.setItem(TOKEN_KEY, token);
  },

  // CARREGAR SESSAO
  carregarSessao() {
    const token = localStorage.getItem(TOKEN_KEY);
    const usuarioSalvo = localStorage.getItem(USER_KEY);
    const usuario = usuarioSalvo ? JSON.parse(usuarioSalvo) : null;

    return { token, usuario };
  },

  limparSessao() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },
};
