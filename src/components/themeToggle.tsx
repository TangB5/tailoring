'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // Assure que le composant est monté côté client
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const isDark = theme === 'dark';

  const handleThemeChange = () => {
    setIsAnimating(true);
    setTheme(isDark ? 'light' : 'dark');
    
    // Réinitialiser l'animation après un court délai
    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <button
      onClick={handleThemeChange}
      className={`
        relative w-14 h-8 rounded-full transition-all duration-500 flex items-center
        ${isDark 
          ? 'bg-primary justify-end' 
          : 'bg-secondary justify-start'
        }
        ${isAnimating ? 'scale-110' : 'scale-100'}
        shadow-lg hover:shadow-xl transition-shadow
        border-2 ${isDark ? 'border-primary/30' : 'border-secondary/30'}
        overflow-hidden
      `}
      aria-label={isDark ? 'Activer le mode clair' : 'Activer le mode sombre'}
    >
      {/* Fond d'arrière-plan animé */}
      <div className={`
        absolute inset-0 rounded-full transition-opacity duration-700
        ${isDark 
          ? 'bg-primary/20 opacity-100' 
          : 'bg-secondary/20 opacity-100'
        }
      `}></div>
      
      {/* Élément de transition animé */}
      <div className={`
        absolute inset-0 rounded-full transition-all duration-500
        ${isDark 
          ? 'bg-primary/0 scale-100' 
          : 'bg-secondary/0 scale-100'
        }
        ${isAnimating 
          ? (isDark 
              ? 'bg-primary/40 scale-125' 
              : 'bg-secondary/40 scale-125'
            ) 
          : ''
        }
      `}></div>
      
      {/* Icône de soleil */}
      <div className={`
        absolute left-1 transition-all duration-500 flex items-center justify-center
        ${isDark ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}
        text-background
      `}>
        <i className="pi pi-sun text-xs" />
      </div>
      
      {/* Icône de lune */}
      <div className={`
        absolute right-1 transition-all duration-500 flex items-center justify-center
        ${isDark ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}
        text-background
      `}>
        <i className="pi pi-moon text-xl text-text" />
      </div>
      
      {/* Bouton circulaire glissant */}
      <div className={`
        absolute w-6 h-6 rounded-full transition-all duration-500 shadow-md
        flex items-center justify-center
        ${isDark 
          ? 'translate-x-6 bg-background text-primary' 
          : 'translate-x-0 bg-background text-secondary'
        }
        ${isAnimating ? (isDark ? 'scale-110' : 'scale-110') : 'scale-100'}
      `}>
        {/* Effet de brillance sur le bouton */}
        <div className={`
          absolute top-0 left-0 w-full h-1/2 rounded-t-full opacity-30
          ${isDark ? 'bg-background' : 'bg-background'}
        `}></div>
        
        {/* Point central pour l'icône active */}
        {isDark ? (
          <div className="w-1 h-1 rounded-full bg-primary/70"></div>
        ) : (
          <div className="w-1 h-1 rounded-full bg-secondary/70"></div>
        )}
      </div>
      
      {/* Étoiles (mode nuit seulement) */}
      {isDark && (
        <>
          <div className="absolute top-2 left-3 w-0.5 h-0.5 rounded-full bg-background/80 animate-pulse"></div>
          <div className="absolute bottom-3 left-5 w-0.5 h-0.5 rounded-full bg-background/60 animate-pulse delay-150"></div>
          <div className="absolute top-4 right-4 w-0.5 h-0.5 rounded-full bg-background/70 animate-pulse delay-300"></div>
        </>
      )}
    </button>
  );
}