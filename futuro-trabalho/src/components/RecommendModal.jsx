import { useEffect, useRef, useState } from 'react';
import { X, Star } from 'lucide-react';

const RECOMMENDATION_REASONS = [
  'Excelente profissional',
  'Possui as habilidades que procuro',
  'Trabalhou comigo anteriormente',
  'Indicação de colega',
  'Perfil alinhado com a vaga',
  'Outro motivo',
];

export default function RecommendModal({ profile, onClose, onRecommend }) {
  const [selectedReason, setSelectedReason] = useState('');
  const [customReason, setCustomReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const modalRef = useRef(null);

  // ✅ CORREÇÃO APLICADA AQUI
  // Este efeito é executado sempre que o `profile` muda.
  // Se um novo perfil for passado (ou seja, o modal abriu),
  // ele limpa os campos do formulário.
  useEffect(() => {
    if (profile) {
      setSelectedReason('');
      setCustomReason('');
    }
  }, [profile]);

  // Efeito para focar e registrar a tecla 'Esc'
  useEffect(() => {
    if (!profile) return;
    
    modalRef.current?.focus();

    const handleEsc = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [profile, onClose]);

  if (!profile) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedReason || isSubmitting) return;

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const reason = selectedReason === 'Outro motivo' ? customReason.trim() : selectedReason;
    onRecommend(profile, reason);
    setIsSubmitting(false);
    // `onClose` já é chamado no `onRecommend` do App.jsx implicitamente
  };

  const canSubmit = selectedReason && (selectedReason !== 'Outro motivo' || customReason.trim());

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        ref={modalRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="recommend-modal-title"
        className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-950"
      >
        <button onClick={onClose} aria-label="Fechar" className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200">
          <X size={20} />
        </button>

        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300">
            <Star size={24} />
          </div>
          <div>
            <h2 id="recommend-modal-title" className="text-lg font-semibold text-gray-900 dark:text-white">Recomendar profissional</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">{profile.nome}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-3 block text-sm font-medium text-gray-700 dark:text-gray-300">Por que você recomenda este profissional?</label>
            <div className="space-y-2">
              {RECOMMENDATION_REASONS.map((reason) => (
                <label key={reason} className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-3 transition hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900">
                  <input type="radio" name="reason" value={reason} checked={selectedReason === reason} onChange={(e) => setSelectedReason(e.target.value)} className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-2 focus:ring-indigo-500" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{reason}</span>
                </label>
              ))}
            </div>
          </div>

          {selectedReason === 'Outro motivo' && (
            <div>
              <label htmlFor="custom-reason" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Especifique o motivo</label>
              <input type="text" id="custom-reason" value={customReason} onChange={(e) => setCustomReason(e.target.value)} placeholder="Digite o motivo da recomendação..." className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-500" maxLength={100} />
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 rounded-full border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800">Cancelar</button>
            <button type="submit" disabled={!canSubmit || isSubmitting} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-amber-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-amber-500">
              {isSubmitting ? (
                <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />Enviando...</>
              ) : (
                <><Star size={16} />Confirmar recomendação</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
