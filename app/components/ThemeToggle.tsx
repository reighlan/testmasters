'use client';

import { useTheme } from '@/app/context/ThemeContext';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-toggle" role="group" aria-label="Display mode toggle">
      <button
        onClick={() => setTheme('modern')}
        className={theme === 'modern' ? 'active' : ''}
        aria-pressed={theme === 'modern'}
      >
        Modern
      </button>
      <button
        onClick={() => setTheme('classic')}
        className={theme === 'classic' ? 'active' : ''}
        aria-pressed={theme === 'classic'}
      >
        Classic
      </button>
    </div>
  );
}
