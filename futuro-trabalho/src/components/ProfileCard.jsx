import { MapPin, Briefcase } from 'lucide-react';

const MAX_SKILLS_TO_SHOW = 3;

export default function ProfileCard({ profile, onClick }) {
  const skillsToShow = profile.habilidadesTecnicas.slice(0, MAX_SKILLS_TO_SHOW);
  const remainingSkills = profile.habilidadesTecnicas.length - skillsToShow.length;

  const handleClick = () => {
    onClick(profile);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') onClick(profile);
  };

  return (
    <article
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg dark:border-gray-700 dark:bg-gray-900 dark:hover:border-indigo-500/60 focus:outline-none focus:ring-2 focus:ring-indigo-500"
    >
      <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400 opacity-80" />

      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={profile.foto}
              alt={`Foto de perfil de ${profile.nome}`}
              className="h-16 w-16 rounded-full object-cover ring-2 ring-indigo-100 dark:ring-indigo-500/40"
            />
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border border-white bg-emerald-400 dark:border-gray-900" />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-semibold text-gray-900 dark:text-white">
              {profile.nome}
            </h3>
            <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-indigo-700 dark:text-indigo-300">
              <Briefcase size={14} />
              <span className="line-clamp-2">{profile.cargo}</span>
            </p>
            <p className="mt-1 flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
              <MapPin size={14} className="shrink-0" />
              <span className="truncate">{profile.localizacao}</span>
            </p>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent dark:via-gray-700" />

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
            Principais habilidades
          </p>
          <div className="flex flex-wrap gap-1.5">
            {skillsToShow.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-medium text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-200"
              >
                {skill}
              </span>
            ))}
            {remainingSkills > 0 && (
              <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                +{remainingSkills} habilidades
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50 px-4 py-2.5 text-xs text-gray-500 transition-colors group-hover:bg-indigo-50/80 group-hover:text-indigo-700 dark:border-gray-800 dark:bg-gray-900/80 dark:group-hover:bg-indigo-950/40 dark:group-hover:text-indigo-200">
        <span>Ver detalhes do profissional</span>
        <span className="text-[11px] font-medium uppercase tracking-wide">
          Abrir perfil →
        </span>
      </div>
    </article>
  );
}
