import { useEffect, useRef, useState } from 'react';
import { X, Send, MessageSquare } from 'lucide-react';

export default function MessageModal({ profile, onClose, onSend }) {
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const modalRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (profile) {
      // Limpa a mensagem de interações anteriores
      setMessage(''); 
      
      // Foca no textarea automaticamente
      textareaRef.current?.focus();

      const handleEsc = (event) => {
        if (event.key === 'Escape') onClose();
      };

      window.addEventListener('keydown', handleEsc);
      return () => window.removeEventListener('keydown', handleEsc);
    }
  }, [profile, onClose]); // Este efeito executa sempre que o 'profile' muda

  if (!profile) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim() || isSubmitting) return;

    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    onSend(profile, message.trim());
    setIsSubmitting(false);
    onClose();
  };

  const canSend = message.trim().length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="message-modal-title"
        className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-950"
      >
        <button
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
        >
          <X size={20} />
        </button>

        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
            <MessageSquare size={24} />
          </div>
          <div>
            <h2
              id="message-modal-title"
              className="text-lg font-semibold text-gray-900 dark:text-white"
            >
              Enviar mensagem
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Para {profile.nome}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="message-text"
              className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Sua mensagem
            </label>
            <textarea
              ref={textareaRef}
              id="message-text"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Olá ${profile.nome.split(' ')[0]}, gostaria de conversar sobre...`}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-500"
              maxLength={500}
            />
            <div className="mt-1.5 text-right text-xs text-gray-400">
              {message.length}/500 caracteres
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!canSend || isSubmitting}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-indigo-600"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Enviando...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Enviar mensagem
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

