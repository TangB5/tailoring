"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import ThemeToggle from "./themeToggle";
import "primeicons/primeicons.css";

export default function MobilNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartItems, setCartItems] = useState(0);
  const pendingAnchor = useRef<string | null>(null);

  // Simuler le chargement du nombre d'articles dans le panier
  useEffect(() => {
    setCartItems(3); // Valeur factice
  }, []);

  // Après navigation, scroll vers l’ancre si nécessaire
  useEffect(() => {
    if (pendingAnchor.current) {
      const id = pendingAnchor.current;
      pendingAnchor.current = null;

      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 200);
    }
  }, [pathname]);

  const mainLinks = [
    { href: "/", icon: "pi-home", label: "Accueil" },
    { href: "/products", icon: "pi-th-large", label: "Catégories" },
    { href: "/cart", icon: "pi-shopping-cart", label: "Panier", badge: cartItems },
  ];

  const menuLinks = [
    {
      label: "Catégories",
      children: [
        { href: "/products#men", icon: "pi-male", label: "Hommes", sectionId: "men" },
        { href: "/products#women", icon: "pi-female", label: "Femmes", sectionId: "women" },
        { href: "/products#unisex", icon: "pi-users", label: "Unisex", sectionId: "unisex" },
      ],
    },
    { href: "#about", icon: "pi-info-circle", label: "À propos" },
    { href: "#testimonial", icon: "pi-star", label: "Témoignages" },
    { href: "#contact", icon: "pi-envelope", label: "Contact" },
    { href: "/account", icon: "pi-user", label: "Compte" },
    { href: "/favorites", icon: "pi-heart", label: "Favoris" },
  ];

  // Navigation avec scroll fluide et sections
  const handleScroll = (href: string, sectionId?: string) => {
    const goToSection = (id: string) => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    if (href.startsWith("#")) {
      const id = href.replace("#", "");
      if (pathname === "/") {
        goToSection(id);
      } else {
        pendingAnchor.current = id;
        router.push("/");
      }
    } else if (sectionId) {
      if (pathname === "/products") {
        goToSection(sectionId);
      } else {
        pendingAnchor.current = sectionId;
        router.push("/products");
      }
    } else {
      router.push(href);
    }

    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Barre de navigation principale (bas écran) */}
      <nav className="lg:hidden fixed bottom-0 left-0 w-full bg-background border-t border-text/20 backdrop-blur-md z-40">
        <div className="flex justify-between items-center px-6 py-3">
          {mainLinks.map(({ href, icon, label, badge }) => {
            const isActive = pathname === href;
            return (
              <button
                key={href}
                onClick={() => handleScroll(href)}
                className={`relative flex flex-col items-center p-2 rounded-xl transition-all duration-300 group ${
                  isActive
                    ? "text-primary bg-primary/10 scale-105"
                    : "text-text/80 hover:text-primary hover:bg-text/5"
                }`}
                aria-label={label}
              >
                <div className="relative">
                  <i className={`pi ${icon} text-xl`} />
                  {badge !== undefined && badge > 0 && (
                    <div className="absolute -top-2 -right-2 bg-primary rounded-full w-5 h-5 text-xs text-background grid place-items-center shadow-sm">
                      {badge > 9 ? "9+" : badge}
                    </div>
                  )}
                </div>
                <span className="text-xs font-accent font-medium mt-1">{label}</span>
              </button>
            );
          })}

          {/* Bouton ThemeToggle */}
          <div className="flex flex-col items-center p-2">
            <ThemeToggle />
            <span className="text-xs font-accent font-medium mt-1">Thème</span>
          </div>

          {/* Bouton menu hamburger */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`flex flex-col items-center p-2 rounded-xl transition-all duration-300 ${
              isMenuOpen
                ? "text-primary bg-primary/10 scale-105"
                : "text-text/80 hover:text-primary hover:bg-text/5"
            }`}
            aria-label="Menu"
            aria-expanded={isMenuOpen}
          >
            <i className={`pi ${isMenuOpen ? "pi-times" : "pi-bars"} text-xl`} />
            <span className="text-xs font-accent font-medium mt-1">Menu</span>
          </button>
        </div>
      </nav>

      {/* Menu dépliant */}
      <div
        className={`fixed inset-0 z-30 lg:hidden transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-text/40" onClick={() => setIsMenuOpen(false)} />

        <div
          className={`absolute bottom-0 left-0 right-0 bg-background rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.15)] transform transition-transform duration-300 ${
            isMenuOpen ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="p-6">
            {/* Poignée */}
            <div className="flex justify-center mb-4">
              <div className="w-12 h-1.5 bg-text/30 rounded-full"></div>
            </div>

            <h3 className="text-xl font-display font-bold text-primary mb-6 text-center">
              Navigation
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {menuLinks.map((link) => {
                // Lien simple
                if (!link.children) {
                  return (
                    <button
                      key={link.href}
                      onClick={() => handleScroll(link.href)}
                      className="flex flex-col items-center justify-center p-4 rounded-xl bg-card/50 text-text hover:bg-primary/10 hover:text-primary transition-all"
                    >
                      <i className={`pi ${link.icon} text-lg mb-2`} />
                      <span className="text-sm font-accent font-medium text-center">{link.label}</span>
                    </button>
                  );
                }

                // Lien avec sous-menu (Catégories)
                return link.children.map((child) => (
                  <button
                    key={child.href}
                    onClick={() => handleScroll(child.href, child.sectionId)}
                    className="flex flex-col items-center justify-center p-4 rounded-xl bg-card/50 text-text hover:bg-primary/10 hover:text-primary transition-all"
                  >
                    <i className={`pi ${child.icon} text-lg mb-2`} />
                    <span className="text-sm font-accent font-medium text-center">{child.label}</span>
                  </button>
                ));
              })}
            </div>

            <button
              onClick={() => setIsMenuOpen(false)}
              className="w-full mt-6 py-3 bg-card text-text rounded-xl font-accent font-medium hover:bg-text/5 transition-colors"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
