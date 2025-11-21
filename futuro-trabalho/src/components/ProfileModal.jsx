import { useEffect, useRef } from 'react';
import { X, MapPin, Briefcase, GraduationCap, Sparkles } from 'lucide-react';

const InfoSection = ({ title, icon: Icon, children }) => (
  <section className="rounded-xl border border-gray-100 bg-gray-50/60 p-4 dark:border-gray-800 dark:bg-gray-900/60">
    <div className="mb-2 flex items-center gap-2">
      {Icon && (
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-200">
          <Icon size={14} />
        </span>
      )}
      <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-300">
        {title}
      </h3>
    </div>
    <div className="text-sm text-gray-700 dark:text-gray-300">{children}</div>
  </section>
);

export default function ProfileModal({ profile, onClose, onRecommend, onSendMessage }) {
  const modalRef = useRef(null);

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

  const hasHobbies = profile.hobbies && profile.hobbies.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        ref={modalRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-modal-title"
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-black/5 dark:bg-gray-950 dark:ring-white/10 focus:outline-none"
      >
        <button
          onClick={onClose}
          aria-label="Fechar modal"
          className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
        >
          <X size={20} />
        </button>

        <header className="mb-6 flex flex-col gap-4 border-b border-gray-100 pb-5 dark:border-gray-800 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={profile.foto}
                alt={`Foto de ${profile.nome}`}
                className="h-24 w-24 rounded-full object-cover ring-4 ring-indigo-100 dark:ring-indigo-800/60"
              />
              <span className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400 dark:border-gray-950" />
            </div>
            <div>
              <h2 id="profile-modal-title" className="text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
                {profile.nome}
              </h2>
              <p className="mt-1 flex items-center gap-2 text-sm font-medium text-indigo-700 dark:text-indigo-300">
                <Briefcase size={16} />
                <span>{profile.cargo}</span>
              </p>
              <p className="mt-1 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                <MapPin size={14} />
                <span>{profile.localizacao}</span>
                {profile.area && (
                  <>
                    <span className="h-1 w-1 rounded-full bg-gray-400" />
                    <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-200">
                      {profile.area}
                    </span>
                  </>
                )}
              </p>
            </div>
          </div>
        </header>

        <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <InfoSection title="Resumo profissional" icon={Sparkles}>
              <p>{profile.resumo}</p>
            </InfoSection>

            <InfoSection title="Stack principal" icon={Briefcase}>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Habilidades técnicas</div>
              <div className="flex flex-wrap gap-1.5">
                {profile.habilidadesTecnicas.map((skill) => (
                  <span key={skill} className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-medium text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-100">{skill}</span>
                ))}
              </div>
              <div className="mt-3 mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Soft skills</div>
              <div className="flex flex-wrap gap-1.5">
                {profile.softSkills.map((skill) => (
                  <span key={skill} className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-100">{skill}</span>
                ))}
              </div>
              {hasHobbies && (
                <>
                  <div className="mt-3 mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Interesses pessoais</div>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.hobbies.map((hobby) => (
                      <span key={hobby} className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-200">{hobby}</span>
                    ))}
                  </div>
                </>
              )}
            </InfoSection>
          </div>

          <InfoSection title="Experiência profissional" icon={Briefcase}>
            <ol className="relative border-l border-gray-200 dark:border-gray-700">
              {profile.experiencias.map((exp) => (
                <li key={exp.empresa + exp.cargo} className="mb-4 ml-4 last:mb-0">
                  <div className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-indigo-500 dark:border-gray-950" />
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{exp.cargo}</p>
                  <p className="text-xs font-medium text-gray-600 dark:text-gray-300">{exp.empresa}</p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-wide text-gray-400 dark:text-gray-500">{exp.inicio} — {exp.fim}</p>
                </li>
              ))}
            </ol>
          </InfoSection>

          <InfoSection title="Formação acadêmica" icon={GraduationCap}>
            <ul className="space-y-2">
              {profile.formacao.map((form) => (
                <li key={form.instituicao + form.curso} className="flex flex-col text-sm">
                  <span className="font-medium text-gray-900 dark:text-white">{form.curso}</span>
                  <span className="text-xs text-gray-600 dark:text-gray-300">{form.instituicao} • {form.ano}</span>
                </li>
              ))}
            </ul>
          </InfoSection>
        </div>

        <footer className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-4 dark:border-gray-800 md:flex-row">
          <button onClick={() => onRecommend(profile)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-950">
            Recomendar profissional
          </button>
          <button onClick={() => onSendMessage(profile)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-800 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-800 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:hover:border-indigo-500 dark:hover:bg-indigo-950/40 dark:hover:text-indigo-100">
            Enviar mensagem
          </button>
        </footer>
      </div>
    </div>
  );
}

