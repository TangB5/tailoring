import ThemeToggle from "../components/themeToggle";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-[--color-background] text-[--color-text] transition-colors duration-300">
      
      {/* Bouton pour basculer le thème */}
      <ThemeToggle />

      {/* Titre */}
      <h1 className="mt-8 text-4xl font-bold  transition-colors duration-300 dark:text-primary">
        Bienvenue chez [Nom de l&rsquo;Oncle]
      </h1>

      {/* Description */}
      <p className="mt-4 text-lg text-center max-w-prose text-[--color-text] transition-colors duration-300">
        Découvrez des créations uniques, inspirées de l&rsquo;élégance africaine.
      </p>

      {/* Exemple de carte personnalisée */}
      <div className="mt-8 p-6 rounded-lg shadow-lg w-full max-w-md bg-[--color-card] text-[--color-text] transition-colors duration-300">
        <p>
          Ce bloc change automatiquement de couleur selon le thème et utilise tes variables CSS.
        </p>
      </div>
    </div>
  );
}