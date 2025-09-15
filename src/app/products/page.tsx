'use client'
import { useState } from "react";
import { ProductProps } from "@/types/type";
import { sampleProducts } from "@/data/sampleProducts";
import ProductCard from "@/components/productCard";
import Collection from "@/components/collection";

export default function ProductsPage() {
  // State pour la catégorie active
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Fonction pour scroller vers une section
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setActiveCategory(id);
  };

  // Filtres
  const filteredProductsMan: ProductProps[] = sampleProducts.filter(
    (product) => product.gender === "men"
  );
  const filteredProductsWoman: ProductProps[] = sampleProducts.filter(
    (product) => product.gender === "women"
  );
  const filteredProductsUniSex: ProductProps[] = sampleProducts.filter(
    (product) => product.gender === "unisex"
  );

  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:px-6 lg:px-8">
      
      {/* Collection avec navigation */}
      <Collection
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        scrollToSection={scrollToSection}
        
      />

      {/* Section Homme */}
      <div id="men" className="max-w-7xl mx-auto mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-text font-display">Collection Homme</h2>
            <div className="w-20 h-1 bg-primary mt-2"></div>
          </div>
          <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-body">
            {filteredProductsMan.length} produits
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProductsMan.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Section Femme */}
      <div id="women" className="max-w-7xl mx-auto mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-text font-display">Collection Femme</h2>
            <div className="w-20 h-1 bg-secondary mt-2"></div>
          </div>
          <span className="bg-secondary text-white px-4 py-1 rounded-full text-sm font-body">
            {filteredProductsWoman.length} produits
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProductsWoman.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Section Unisexe */}
      <div id="unisex" className="max-w-7xl mx-auto mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-text font-display">Collection Unisexe</h2>
            <div className="w-20 h-1 bg-tertiary mt-2"></div>
          </div>
          <span className="bg-tertiary text-white px-4 py-1 rounded-full text-sm font-body">
            {filteredProductsUniSex.length} produits
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProductsUniSex.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Bouton de retour en haut */}
      <div className="flex justify-center mt-8">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-body hover:bg-opacity-90 transition-all"
        >
          <i className="pi pi-arrow-up"></i>
          Retour en haut
        </button>
      </div>
    </div>
  );
}
