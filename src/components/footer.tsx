// components/Footer.jsx

import { Playfair_Display, Roboto, Ubuntu } from 'next/font/google';
import Link from 'next/link';

// Chargement des polices avec next/font
const playfair = Playfair_Display({ subsets: ['latin'], weight: '700' });
const roboto = Roboto({ subsets: ['latin'], weight: ['400', '700'] });
const ubuntu = Ubuntu({ subsets: ['latin'], weight: '500' });

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 md:py-16 transition-colors duration-300
                       bg-[var(--color-card)] text-[var(--color-text)] border-t border-text/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-12 border-b border-text/10 pb-12 mb-8">
          
          {/* Section 1: Logo et slogan */}
          <div className="md:col-span-2 lg:col-span-1 flex flex-col items-start space-y-4">
            <Link href="/" className={`${playfair.className} text-4xl text-[var(--color-secondary)]`}>
              Gabriel
            </Link>
            <p className={`${roboto.className} text-base opacity-80`}>
              L&rsquo;élégance tissée à la main, inspirée par l&rsquo;Afrique.
            </p>
            {/* Icônes de réseaux sociaux */}
            <div className="flex space-x-4 mt-4">
              <Link href="https://facebook.com" aria-label="Facebook">
                <i className="pi pi-facebook text-2xl text-[var(--color-tertiary)] hover:text-[var(--color-primary)] transition-colors duration-300"></i>
              </Link>
              <Link href="https://instagram.com" aria-label="Instagram">
                <i className="pi pi-instagram text-2xl text-[var(--color-tertiary)] hover:text-[var(--color-primary)] transition-colors duration-300"></i>
              </Link>
              <Link href="https://twitter.com" aria-label="Twitter">
                <i className="pi pi-twitter text-2xl text-[var(--color-tertiary)] hover:text-[var(--color-primary)] transition-colors duration-300"></i>
              </Link>
              <Link href="https://linkedin.com" aria-label="LinkedIn">
                <i className="pi pi-linkedin text-2xl text-[var(--color-tertiary)] hover:text-[var(--color-primary)] transition-colors duration-300"></i>
              </Link>
            </div>
          </div>

          {/* Section 2: Navigation rapide */}
          <div className="md:col-span-1 lg:col-span-1">
            <h3 className={`${ubuntu.className} text-lg font-medium mb-4 uppercase tracking-wider`}>Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className={`${roboto.className} text-base hover:text-[var(--color-primary)] transition-colors duration-300`}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className={`${roboto.className} text-base hover:text-[var(--color-primary)] transition-colors duration-300`}>
                  Collections
                </Link>
              </li>
              <li>
                <Link href="#about" className={`${roboto.className} text-base hover:text-[var(--color-primary)] transition-colors duration-300`}>
                  À propos
                </Link>
              </li>
              <li>
                <Link href="#contact" className={`${roboto.className} text-base hover:text-[var(--color-primary)] transition-colors duration-300`}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Section 3: Contact */}
          <div className="md:col-span-1 lg:col-span-1">
            <h3 className={`${ubuntu.className} text-lg font-medium mb-4 uppercase tracking-wider`}>Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <i className="pi pi-envelope text-xl text-[var(--color-tertiary)]"></i>
                <a href="mailto:contact@gabrielcouturier.com" className={`${roboto.className} text-base hover:text-[var(--color-primary)] transition-colors duration-300`}>
                  contact@gabrielcouturier.com
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <i className="pi pi-phone text-xl text-[var(--color-tertiary)]"></i>
                <a href="tel:+33612345678" className={`${roboto.className} text-base hover:text-[var(--color-primary)] transition-colors duration-300`}>
                  +33 6 12 34 56 78
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Droit d'auteur */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm opacity-60">
          <p className={`${roboto.className}`}>
            &copy; {currentYear} Gabriel Couturier. Tous droits réservés.
          </p>
          <div className={`${roboto.className} mt-4 md:mt-0`}>
            <span>Design par KingTang </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;