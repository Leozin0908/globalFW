import { useMemo, useState, useEffect } from 'react';
import { MessageSquare, X, Trash2, UserX } from 'lucide-react';

// Modal que exibe a conversa completa com uma pessoa
function ConversationModal({ contact, messages, onClose, onDeleteMessage, onDeleteContact }) {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (!contact) return;

    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contact]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 150);
  };

  if (!contact) return null;

  // Mensagens só dessa pessoa, ordenadas por data (mais antigas em cima)
  const conversationMessages = useMemo(
    () =>
      messages
        .filter((m) => m.to.nome === contact.nome)
        .sort((a, b) => new Date(a.date) - new Date(b.date)),
    [messages, contact]
  );

  const handleDeleteContactClick = () => {
    onDeleteContact(contact.nome);
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="conversation-modal-title"
        className={`relative flex w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 transition-transform transition-opacity dark:bg-gray-950 dark:ring-white/10 ${
          isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        {/* Cabeçalho */}
        <header className="flex items-center justify-between gap-3 border-b border-gray-100 bg-gray-50 px-5 py-3 dark:border-gray-800 dark:bg-gray-900/80">
          <div className="flex items-center gap-3">
            <img
              src={contact.foto}
              alt={`Foto de ${contact.nome}`}
              className="h-10 w-10 rounded-full object-cover"
            />
            <div>
              <h2
                id="conversation-modal-title"
                className="text-sm font-semibold text-gray-900 dark:text-white"
              >
                Conversa com {contact.nome}
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {conversationMessages.length} mensagem
                {conversationMessages.length !== 1 && 's'} enviada
                {conversationMessages.length !== 1 && 's'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Apagar contato inteiro (todas as mensagens dele) */}
            <button
              onClick={handleDeleteContactClick}
              className="rounded-full p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 dark:text-gray-500 dark:hover:bg-red-900/20 dark:hover:text-red-400"
              aria-label="Remover contato"
              title="Remover todas as mensagens deste contato"
            >
              <UserX size={16} />
            </button>

            <button
              onClick={handleClose}
              aria-label="Fechar"
              className="rounded-full p-2 text-gray-500 hover:bg-gray-200/70 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        {/* Corpo da conversa */}
        <div className="flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-gray-50/60 to-white px-4 py-4 dark:from-gray-900 dark:to-gray-950">
          {conversationMessages.length === 0 ? (
            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
              Nenhuma mensagem para este contato.
            </p>
          ) : (
            conversationMessages.map((msg, index) => {
              const currentDate = new Date(msg.date);
              const previous = conversationMessages[index - 1];
              const previousDate = previous ? new Date(previous.date) : null;

              const showDateSeparator =
                !previousDate ||
                currentDate.toDateString() !== previousDate.toDateString();

              return (
                <div key={msg.id}>
                  {showDateSeparator && (
                    <div className="mb-2 flex justify-center">
                      <span className="rounded-full bg-gray-200 px-3 py-0.5 text-[11px] font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                        {currentDate.toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-end">
                    <div className="group relative max-w-[80%] rounded-2xl bg-indigo-600 px-3 py-2 text-sm text-white shadow-sm dark:bg-indigo-500">
                      <p className="whitespace-pre-wrap break-words">
                        {msg.text}
                      </p>
                      <div className="mt-1 flex items-center justify-between gap-3 text-[10px] text-indigo-100/80">
                        <span>
                          {currentDate.toLocaleTimeString('pt-BR', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                        <button
                          onClick={() => onDeleteMessage(msg.id)}
                          className="rounded-full p-1 text-indigo-100/70 opacity-0 transition group-hover:opacity-100 hover:bg-indigo-500/60"
                          aria-label="Apagar mensagem"
                          title="Apagar mensagem"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default function MessagesPanel({ messages, onDeleteMessage, onDeleteContact }) {
  const [activeContact, setActiveContact] = useState(null);

  // Agrupa mensagens por pessoa e ordena pela última mensagem (tipo WhatsApp)
  const conversations = useMemo(() => {
    const map = new Map();

    messages.forEach((msg) => {
      const key = msg.to.nome; // ideal: usar um ID único se tiver
      const existing = map.get(key);

      if (!existing) {
        map.set(key, {
          contact: msg.to,
          lastMessage: msg,
        });
      } else if (new Date(msg.date) > new Date(existing.lastMessage.date)) {
        existing.lastMessage = msg;
      }
    });

    return Array.from(map.values()).sort(
      (a, b) =>
        new Date(b.lastMessage.date) - new Date(a.lastMessage.date)
    );
  }, [messages]);

  const handleOpenConversation = (contact) => {
    setActiveContact(contact);
  };

  const handleCloseConversation = () => {
    setActiveContact(null);
  };

  const handleDeleteContactFromList = (e, contact) => {
    e.stopPropagation(); // não abrir a conversa
    onDeleteContact(contact.nome);
    if (activeContact && activeContact.nome === contact.nome) {
      setActiveContact(null);
    }
  };

  return (
    <>
      <div className="rounded-lg bg-white shadow-lg dark:bg-gray-900 lg:sticky lg:top-8">
        <div className="border-b border-gray-200 px-4 py-3 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Mensagens
          </h2>
          <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
            Conversas recentes com profissionais
          </p>
        </div>

        <div className="h-[60vh] overflow-y-auto p-4">
          {conversations.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-gray-500 dark:text-gray-400">
              <MessageSquare size={40} className="mb-2" />
              <p className="text-sm">Nenhuma mensagem enviada ainda.</p>
              <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                Envie uma mensagem a partir do perfil de um profissional.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {conversations.map(({ contact, lastMessage }) => (
                <li
                  key={contact.nome}
                  className="group flex cursor-pointer items-center gap-3 rounded-lg bg-gray-50 p-3 transition hover:-translate-y-[1px] hover:bg-indigo-50 hover:shadow-sm dark:bg-gray-800/60 dark:hover:bg-indigo-950/40"
                  onClick={() => handleOpenConversation(contact)}
                >
                  <img
                    src={contact.foto}
                    alt={`Foto de ${contact.nome}`}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">
                        {contact.nome}
                      </p>
                      <span className="shrink-0 text-[11px] font-medium text-gray-400 dark:text-gray-500">
                        {new Date(lastMessage.date).toLocaleTimeString(
                          'pt-BR',
                          {
                            hour: '2-digit',
                            minute: '2-digit',
                          }
                        )}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-gray-600 dark:text-gray-300">
                      {lastMessage.text}
                    </p>
                  </div>

                  {/* Botão para apagar o contato inteiro direto da lista */}
                  <button
                    onClick={(e) => handleDeleteContactFromList(e, contact)}
                    className="shrink-0 rounded-full p-1.5 text-gray-400 opacity-0 transition hover:bg-red-50 hover:text-red-600 group-hover:opacity-100 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                    aria-label="Remover contato"
                    title="Remover todas as mensagens deste contato"
                  >
                    <UserX size={14} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Modal de conversa estilo WhatsApp */}
      {activeContact && (
        <ConversationModal
          contact={activeContact}
          messages={messages}
          onClose={handleCloseConversation}
          onDeleteMessage={onDeleteMessage}
          onDeleteContact={onDeleteContact}
        />
      )}
    </>
  );
}


