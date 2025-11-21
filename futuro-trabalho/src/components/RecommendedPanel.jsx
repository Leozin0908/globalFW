import { Star, Trash2 } from 'lucide-react';
import { useState } from 'react';

export default function RecommendedPanel({ recommendations, onDelete }) {
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = (id) => {
    setDeletingId(id);
    setTimeout(() => {
      onDelete(id);
      setDeletingId(null);
    }, 200);
  };

  return (
    <div className="rounded-lg bg-white shadow-lg dark:bg-gray-900 lg:sticky lg:top-8">
      <div className="border-b border-gray-200 p-4 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Profissionais Recomendados
        </h2>
      </div>

      <div className="h-[60vh] overflow-y-auto p-4">
        {recommendations.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center text-gray-500 dark:text-gray-400">
            <Star size={40} className="mb-2" />
            <p className="text-sm">Nenhum profissional recomendado ainda.</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {recommendations.map((item) => (
              <li
                key={item.id}
                className={`group rounded-lg bg-gray-50 p-3 dark:bg-gray-800/50 transition-all ${
                  deletingId === item.id ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
                }`}
              >
                <div className="flex items-start gap-3">
                  <img
                    src={item.profile.foto}
                    alt={`Foto de ${item.profile.nome}`}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                          {item.profile.nome}
                        </p>
                        <p className="text-xs text-indigo-600 dark:text-indigo-300 truncate">
                          {item.profile.cargo}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-[11px] font-medium text-amber-700 dark:bg-amber-900/40 dark:text-amber-200">
                          <Star size={12} />
                          Recomendado
                        </span>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="shrink-0 rounded-full p-1.5 text-gray-400 opacity-0 transition hover:bg-red-50 hover:text-red-600 group-hover:opacity-100 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                          aria-label="Remover recomendação"
                          title="Remover recomendação"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    {item.reason && (
                      <p className="mt-2 text-xs text-gray-700 dark:text-gray-300">
                        <span className="font-semibold">Motivo: </span>
                        {item.reason}
                      </p>
                    )}

                    <p className="mt-2 text-right text-[11px] text-gray-400 dark:text-gray-500">
                      {new Date(item.date).toLocaleString('pt-BR', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
