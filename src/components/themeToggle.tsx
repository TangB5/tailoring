'use client';

import { useTheme } from 'next-themes';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="p-3 rounded-full bg-gradient-to-r from-[--color-primary] to-[--color-secondary] text-[--color-text] shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center"
      aria-label={theme === 'dark' ? 'Activer le mode clair' : 'Activer le mode sombre'}
    >
      {theme === 'dark' ? (
        <i className="pi pi-sun" style={{ fontSize: '1.2rem', color: 'var(--color-secondary)' }}></i>
      ) : (
        <i className="pi pi-moon" style={{ fontSize: '1.2rem', color: 'var(--color-secondary)' }}></i>
      )}
    </button>
  );
}
