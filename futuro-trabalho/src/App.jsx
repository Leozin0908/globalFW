import { useState, useMemo, useEffect } from 'react';

// Componentes
import Header from './components/Header.jsx';
import SearchFilter from './components/SearchFilter.jsx';
import ProfileCard from './components/ProfileCard.jsx';
import ProfileModal from './components/ProfileModal.jsx';
import MessageModal from './components/MessageModal.jsx';
import RecommendModal from './components/RecommendModal.jsx';
import Toast from './components/Toast.jsx';
import MessagesPanel from './components/MessagesPanel.jsx';
import RecommendedPanel from './components/RecommendedPanel.jsx';

// Dados
import profileData from './data/profissionais.json';

const allProfiles = profileData;

// Helpers de persistência
const STORAGE_KEYS = {
  MESSAGES: 'talent_app_sent_messages',
  RECOMMENDED: 'talent_app_recommended_list',
};

function loadFromStorage(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // silenciosamente ignora erro de storage
  }
}

export default function App() {
  // Filtros e busca
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    area: '',
    localizacao: '',
    tecnologia: '',
  });

  // Carrega mensagens e recomendações do localStorage na primeira renderização
  const [sentMessages, setSentMessages] = useState(() =>
    loadFromStorage(STORAGE_KEYS.MESSAGES, [])
  );
  const [recommendedList, setRecommendedList] = useState(() =>
    loadFromStorage(STORAGE_KEYS.RECOMMENDED, [])
  );

  // UI (modais, abas, etc.)
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [messageModalProfile, setMessageModalProfile] = useState(null);
  const [recommendModalProfile, setRecommendModalProfile] = useState(null);
  const [toast, setToast] = useState(null);
  const [sideTab, setSideTab] = useState('messages'); // 'messages' | 'recommended'

  // Sempre que mensagens mudarem, salva no localStorage
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.MESSAGES, sentMessages);
  }, [sentMessages]);

  // Sempre que recomendados mudarem, salva no localStorage
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.RECOMMENDED, recommendedList);
  }, [recommendedList]);

  // Perfis filtrados
  const filteredProfiles = useMemo(() => {
    let result = allProfiles;
    const term = searchTerm.toLowerCase();

    if (term) {
      result = result.filter(
        (p) =>
          p.nome.toLowerCase().includes(term) ||
          p.cargo.toLowerCase().includes(term) ||
          p.habilidadesTecnicas.some((skill) =>
            skill.toLowerCase().includes(term)
          )
      );
    }

    if (filters.area) {
      result = result.filter((p) => p.area === filters.area);
    }
    if (filters.tecnologia) {
      result = result.filter((p) =>
        p.habilidadesTecnicas.includes(filters.tecnologia)
      );
    }
    if (filters.localizacao) {
      result = result.filter((p) => p.localizacao === filters.localizacao);
    }

    return result;
  }, [searchTerm, filters]);

  // Handlers
  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({ ...prev, [filterName]: value }));
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleRecommend = (profile, reason) => {
    const recommendation = {
      id: Date.now(),
      profile,
      reason,
      date: new Date().toISOString(),
    };
    setRecommendedList((prev) => [recommendation, ...prev]);
    showToast(`✨ ${profile.nome} foi recomendado com sucesso!`, 'success');
    setRecommendModalProfile(null);
    setSideTab('recommended');
  };

  const handleSendMessage = (profile, text) => {
    const newMessage = {
      id: Date.now(),
      to: { nome: profile.nome, foto: profile.foto },
      text: text,
      date: new Date().toISOString(),
    };
    setSentMessages((prevMessages) => [newMessage, ...prevMessages]);
    showToast(`✉️ Mensagem enviada para ${profile.nome}!`, 'success');
    setMessageModalProfile(null);
    setSelectedProfile(null);
  };

  // Deletar UMA mensagem
  const handleDeleteMessage = (messageId) => {
    setSentMessages((prev) => prev.filter((msg) => msg.id !== messageId));
    showToast('🗑️ Mensagem removida com sucesso!', 'success');
  };

  // Deletar TODAS as mensagens de um contato
  const handleDeleteContact = (contactName) => {
    setSentMessages((prev) =>
      prev.filter((msg) => msg.to.nome !== contactName)
    );
    showToast(`🗑️ Todas as mensagens de ${contactName} foram removidas!`, 'success');
  };

  const handleDeleteRecommendation = (recommendationId) => {
    setRecommendedList((prev) =>
      prev.filter((rec) => rec.id !== recommendationId)
    );
    showToast('🗑️ Recomendação removida com sucesso!', 'success');
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 dark:bg-gray-950 dark:text-gray-200">
      <Header />

      <main className="container mx-auto p-4 md:p-8">
        <SearchFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filters={filters}
          onFilterChange={handleFilterChange}
          allProfiles={allProfiles}
        />

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Coluna lateral com Abas */}
          <div className="lg:col-span-3">
            <div className="mb-3 flex rounded-full bg-gray-100 p-1 text-sm font-medium text-gray-600 dark:bg-gray-900 dark:text-gray-300">
              <button
                type="button"
                onClick={() => setSideTab('messages')}
                className={`flex-1 rounded-full px-3 py-1.5 transition ${
                  sideTab === 'messages'
                    ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-800 dark:text-white'
                    : 'hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Mensagens
              </button>
              <button
                type="button"
                onClick={() => setSideTab('recommended')}
                className={`flex-1 rounded-full px-3 py-1.5 transition ${
                  sideTab === 'recommended'
                    ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-800 dark:text-white'
                    : 'hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Recomendados
              </button>
            </div>

            {sideTab === 'messages' ? (
              <MessagesPanel
                messages={sentMessages}
                onDeleteMessage={handleDeleteMessage}
                onDeleteContact={handleDeleteContact}
              />
            ) : (
              <RecommendedPanel
                recommendations={recommendedList}
                onDelete={handleDeleteRecommendation}
              />
            )}
          </div>

          {/* Grid de Perfis */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredProfiles.length > 0 ? (
                filteredProfiles.map((profile) => (
                  <ProfileCard
                    key={profile.id}
                    profile={profile}
                    onClick={setSelectedProfile}
                  />
                ))
              ) : (
                <p className="col-span-full text-center text-gray-500">
                  Nenhum perfil encontrado para os filtros selecionados.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Modais e Notificações */}
      <ProfileModal
        profile={selectedProfile}
        onClose={() => setSelectedProfile(null)}
        onRecommend={(profile) => setRecommendModalProfile(profile)}
        onSendMessage={(profile) => setMessageModalProfile(profile)}
      />

      <MessageModal
        profile={messageModalProfile}
        onClose={() => setMessageModalProfile(null)}
        onSend={handleSendMessage}
      />

      <RecommendModal
        profile={recommendModalProfile}
        onClose={() => setRecommendModalProfile(null)}
        onRecommend={handleRecommend}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}



