"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Stocke temporairement une ancre à scroller après navigation
  const pendingAnchor = useRef<string | null>(null);

  const links = [
    { href: "/", label: "home" },
    {
      label: "categories",
      children: [
        { href: "/products#men", label: "men’s", sectionId: "men" },
        { href: "/products#women", label: "women’s", sectionId: "women" },
        { href: "/products#unisex", label: "unisex", sectionId: "unisex" },
      ],
    },
    { href: "#about", label: "about us" },
    { href: "#testimonial", label: "testimonials" },
    { href: "#contact", label: "contact" },
  ];

  // Fermer le dropdown en cliquant à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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

  // Gérer l'ouverture/fermeture du dropdown
  const handleDropdownToggle = (label: string) => {
    if (activeDropdown === label) {
      setActiveDropdown(null);
      setOpen(false);
    } else {
      setActiveDropdown(label);
      setOpen(true);
    }
  };

  // Scroll fluide
  const handleScroll = (href: string, sectionId?: string) => {
    const goToSection = (id: string) => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    // Liens vers la home (#about, #contact, etc.)
    if (href.startsWith("#")) {
      const id = href.replace("#", "");
      if (pathname === "/") {
        goToSection(id);
      } else {
        pendingAnchor.current = id;
        router.push("/");
      }
    }
    // Liens vers /products avec section
    else if (sectionId) {
      if (pathname === "/products") {
        goToSection(sectionId);
      } else {
        pendingAnchor.current = sectionId;
        router.push("/products");
      }
    }
    // Lien simple (ex: home sans #)
    else {
      router.push(href);
    }

    setOpen(false);
    setActiveDropdown(null);
  };

  return (
    <nav className="hidden md:block sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-text/10">
      <div className="container mx-auto py-4 flex justify-center">
        <div className="flex w-fit gap-10">
          {links.map((link) => {
            const isDropdown = !!link.children;
            const isCategoriesActive =
              pathname.startsWith("/mens") ||
              pathname.startsWith("/womens") ||
              pathname === "/categories";

            // Lien simple
            if (!isDropdown) {
              return (
                <button
                  key={link.href}
                  onClick={() => handleScroll(link.href)}
                  className={`navbar_link uppercase relative cursor-pointer transition-all duration-300 py-2 ${
                    pathname === link.href
                      ? "text-primary after:scale-x-100 font-medium"
                      : "text-text/90 hover:text-primary"
                  }`}
                >
                  {link.label}
                  {pathname === link.href && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full transition-all duration-300"></span>
                  )}
                </button>
              );
            }

            // Lien avec sous-menu
            return (
              <div
                key={link.label}
                className="relative group"
                ref={dropdownRef}
                onMouseEnter={() => {
                  setOpen(true);
                  setActiveDropdown(link.label);
                }}
                onMouseLeave={() => {
                  setOpen(false);
                  setActiveDropdown(null);
                }}
              >
                <button
                  onClick={() => handleDropdownToggle(link.label)}
                  className={`navbar_link uppercase relative cursor-pointer transition-all duration-300 py-2 flex items-center ${
                    isCategoriesActive
                      ? "text-primary after:scale-x-100 font-medium"
                      : "text-text/90 hover:text-primary"
                  }`}
                  aria-expanded={activeDropdown === link.label}
                >
                  {link.label}
                  <svg
                    className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                      activeDropdown === link.label ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                  {isCategoriesActive && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full transition-all duration-300"></span>
                  )}
                </button>

                {/* Sous-menu */}
                <div
                  className={`absolute left-1/2 transform -translate-x-1/2 top-full mt-1 bg-background border border-text/10 shadow-xl rounded-xl py-3 transition-all duration-300 min-w-[180px] ${
                    open && activeDropdown === link.label
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-2"
                  }`}
                >
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 rotate-45 bg-background border-t border-l border-text/10"></div>

                  {link.children.map((child) => {
                    const isChildActive = pathname === child.href;
                    return (
                      <button
                        key={child.href}
                        className={`block w-full text-left px-6 py-2 transition-all duration-300 relative group/item ${
                          isChildActive
                            ? "text-primary font-medium bg-primary/5"
                            : "text-text/90 hover:text-primary hover:bg-text/5"
                        }`}
                        onClick={() => handleScroll(child.href, child.sectionId)}
                      >
                        {child.label}
                        {isChildActive && (
                          <span className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-4 bg-primary rounded-r-full"></span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
