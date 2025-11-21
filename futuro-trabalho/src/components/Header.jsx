import { Sun, Moon } from 'lucide-react';
import useDarkMode from '../hooks/useDarkMode';

export default function Header() {
  const [isDarkMode, setDarkMode] = useDarkMode();

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
          FuturoWork
        </h1>
        <button
          onClick={() => setDarkMode(!isDarkMode)}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
}
