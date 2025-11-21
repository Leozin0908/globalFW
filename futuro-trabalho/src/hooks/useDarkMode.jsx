import { useEffect, useState } from 'react';

export default function useDarkMode() {
  const [isDarkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  return [isDarkMode, setDarkMode];
}



