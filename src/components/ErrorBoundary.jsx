import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  // Atualiza o estado para que a próxima renderização mostre a UI de reserva (permite atualizar o estado em resposta a um erro e exibir uma mensagem de erro para o usuário)
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  // Opcional - Para mostrar o erro no console
  componentDidCatch(error, errorInfo) {
    console.error('Erro capiturado pelo error Boundary', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 bg-red-500/10 border border-red-500 rounded-xl text-center text-red-200">
          <h2 className="text-xl font-bold mb-2">
            Ops! Algo deu errado nesta secção.
          </h2>
          <p className="text-sm mb-4">{this.state.error?.message}</p>

          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors cursor-pointer"
          >
            Tentar Novamente
          </button>
        </div>
      );
    }

    return this.props.children
  }
}
