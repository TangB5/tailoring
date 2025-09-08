
import type { Metadata } from "next";
import {
  Playfair_Display,
  Roboto,
  Ubuntu,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["700"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const ubuntu = Ubuntu({
  variable: "--font-ubuntu",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  title: "G&S New Look - Couture & Stylisme",
  description: "Découvrez les créations uniques de gabriel, couturier, styliste et modéliste. Achetez des vêtements inspirés de l'élégance africaine.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body
        className={`${playfair.variable} ${roboto.variable} ${ubuntu.variable} antialiased transition-colors duration-300`}
      >
        {/* ThemeProvider va gérer le thème clair/sombre */}
        <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
