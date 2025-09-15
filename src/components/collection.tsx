import "primeicons/primeicons.css";
import { useState, useEffect } from "react";

interface CollectionProps {
  activeCategory: string;
  setActiveCategory: (value: string) => void;
  scrollToSection: (id: string) => void;
}

// Composant abstrait pour le bouton de catégorie, réutilisable.
const CategoryButton = ({
  label,
  icon,
  isActive,
  onClick,
}: {
  label: string;
  icon: string;
  isActive: boolean;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-3 px-6 py-4 rounded-xl font-body transition-all duration-300 shadow-sm border-2 relative overflow-hidden group
      ${
        isActive
          ? "bg-gradient-to-r from-primary to-primary-dark text-white border-primary shadow-lg scale-105"
          : "bg-white text-text border-gray-200 hover:bg-gray-50 hover:text-primary hover:border-primary/30 hover:shadow-md"
      }`}
    aria-pressed={isActive}
  >
    {/* Effet d'arrière-plan animé pour les boutons actifs */}
    {isActive && (
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-20"></div>
    )}
    
    {/* Animation au survol */}
    <span className="absolute inset-0 w-full h-0 transition-all duration-300 bg-primary/5 group-hover:h-full opacity-0 group-hover:opacity-100"></span>
    
    <i className={`pi ${icon} text-lg relative z-10 ${isActive ? "text-white" : "text-primary"}`} />
    <span className="font-medium relative z-10">{label}</span>
    
    {/* Indicateur pour le bouton actif */}
    {isActive && (
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-white rounded-t-full"></div>
    )}
  </button>
);

// Données des catégories regroupées dans un tableau pour une meilleure maintenabilité.
const categories = [
  { id: "men", label: "Homme", icon: "pi-mars" },
  { id: "women", label: "Femme", icon: "pi-venus" },
  { id: "unisex", label: "Unisexe", icon: "pi-venus-mars" },
  { id: "all", label: "Tous", icon: "pi-th-large" },
];

export default function Collection({
  activeCategory,
  setActiveCategory,
  scrollToSection,
}: CollectionProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fonction de gestion des clics pour les catégories, centralisant la logique.
  const handleCategoryClick = (id: string) => {
    if (id === "all") {
      setActiveCategory("all");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setActiveCategory(id);
      scrollToSection(id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-10">
      <div className="text-center mb-12">
        
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 font-display mb-4 tracking-tight">
          Notre Collection <span className="text-primary">Exclusive</span>
          <span className="inline-block ml-2">✨</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 font-body max-w-3xl mx-auto leading-relaxed">
          Découvrez une gamme de produits soigneusement sélectionnés, conçus pour sublimer 
          votre style au quotidien. Qualité exceptionnelle et design raffiné.
        </p>
      </div>

      <div className={`sticky top-4 z-10 bg-white/80 backdrop-blur-sm rounded-2xl p-2 transition-all duration-300 ${isScrolled ? "shadow-lg" : ""}`}>
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <CategoryButton
              key={category.id}
              label={category.label}
              icon={category.icon}
              isActive={activeCategory === category.id}
              onClick={() => handleCategoryClick(category.id)}
            />
          ))}
        </div>
      </div>

      {/* Indicateur visuel de la catégorie active (optionnel) */}
      <div className="text-center mt-8">
        <span className="inline-flex items-center text-sm text-gray-500">
          <i className="pi pi-info-circle mr-2"></i>
          Catégorie active: {categories.find(c => c.id === activeCategory)?.label}
        </span>
      </div>
    </div>
  );
}