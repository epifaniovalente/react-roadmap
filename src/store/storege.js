const TOKEN_KEY = '@App:token';
const USER_KEY = '@App:user';

export const storage = {
  salvarSessao(usuario, token) {
    localStorage.setItem(USER_KEY, JSON.stringify(usuario));
    localStorage.setItem(TOKEN_KEY, token);
  },

  // Obter sessão para quando a APP é carregada se existir
  obterSessao() {
    const token = localStorage.getItem(TOKEN_KEY);
    const usuarioSalvo = localStorage.getItem(USER_KEY);
    const usuario = usuarioSalvo ? JSON.parse(usuarioSalvo) : null;

    return { token, usuario };
  },

  // LIMPAR OS DADOS QUANDO DESEJAR TERMINAR SESSÃO
  limparSessao(){
    localStorage.removeItem(USER_KEY)
    localStorage.removeItem(TOKEN_KEY)
  }

};
