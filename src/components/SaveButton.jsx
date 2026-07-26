import { useState } from 'react';
import { createPortal } from 'react-dom';

// Componente de notificação
function ToastNotification({ message, onClose }) {
  // Teletransporta a notificação diretamente para o <body> do navegador
  return createPortal(
    <div className="fixed top-5 right-5 bg-emerald-600 text-white px-6 py-3 rounded-lg shadow-2xl flex items-center gap-4 z-50 animate-bounce">
      <span>{message}</span>
      <button
        onClick={onClose}
        className="font-bold text-xs bg-emerald-800 p-1 rounded"
      >
        X
      </button>
    </div>,
    document.body // <-- Destino: O corpo inteiro da página!
  );
}

export function SaveButton() {
  const [verNotificacao, setVerNotificacao] = useState(false);

  return (
    <div className="w-sm mt-4 p-4 bg-slate-800 rounded-lg">
      <button 
        onClick={() => setVerNotificacao(true)}
        className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded"
      >
        Guardar Perfil
      </button>

      {/* A notificação é ativada AQUI no código... */}
      {verNotificacao && (
        <ToastNotification 
          message="Perfil atualizado com sucesso!" 
          onClose={() => setVerNotificacao(false)} 
        />
      )}
    </div>
  );
}
