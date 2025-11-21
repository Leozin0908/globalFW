import { useMemo } from 'react';

export default function SearchFilter({
  searchTerm,
  onSearchChange,
  filters,
  onFilterChange,
  allProfiles,
}) {
  // useMemo para evitar recalcular as opções de filtro em cada renderização
  const filterOptions = useMemo(() => {
    const uniqueAreas = [...new Set(allProfiles.map(p => p.area).filter(Boolean))];
    const uniqueLocalizacoes = [...new Set(allProfiles.map(p => p.localizacao).filter(Boolean))];
    const uniqueTechs = [
      ...new Set(allProfiles.flatMap(p => p.habilidadesTecnicas || [])),
    ].sort();
    
    return { uniqueAreas, uniqueLocalizacoes, uniqueTechs };
  }, [allProfiles]);

  return (
    <div className="rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Campo de busca */}
        <div className="md:col-span-1">
          <input
            type="text"
            placeholder="Buscar por nome, cargo ou tecnologia..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-gray-50 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-700"
          />
        </div>

        {/* Filtros */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:col-span-2">
          {/* Área */}
          <select
            name="area"
            value={filters.area}
            onChange={(e) => onFilterChange('area', e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-700"
          >
            <option value="">Todas as áreas</option>
            {filterOptions.uniqueAreas.map(area => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>

          {/* Tecnologia */}
          <select
            name="tecnologia"
            value={filters.tecnologia}
            onChange={(e) => onFilterChange('tecnologia', e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-700"
          >
            <option value="">Todas as tecnologias</option>
            {filterOptions.uniqueTechs.map(tech => (
              <option key={tech} value={tech}>{tech}</option>
            ))}
          </select>

          {/* Localização */}
          <select
            name="localizacao"
            value={filters.localizacao}
            onChange={(e) => onFilterChange('localizacao', e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-700"
          >
            <option value="">Todas as cidades</option>
            {filterOptions.uniqueLocalizacoes.map(loc => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
