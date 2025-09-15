import type { Metadata } from "next";
import {
  Playfair_Display,
  Roboto,
  Ubuntu,
} from "next/font/google";
import "./globals.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ThemeProvider } from "next-themes";
import Headers from "@/components/Headers";
import HeaderMain from '@/components/HeaderMain';
import Navbar from '@/components/Navbar';
import MobileNavbar from '@/components/MobilNavbar';
import Footer from "@/components/footer";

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
  description:
    "Découvrez les créations uniques de Gabriel, couturier, styliste et modéliste. Achetez des vêtements inspirés de l'élégance africaine.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${roboto.variable} ${ubuntu.variable} antialiased transition-colors duration-300`}
      >
       
        <ThemeProvider
          attribute="class"  // ou "class" si tu utilises des classes "dark:"
          defaultTheme="system"
          enableSystem
        >
          <Headers />
          <HeaderMain />
          <Navbar />
          <MobileNavbar />
          {children}
          <Footer/>
        </ThemeProvider>
      </body>
    </html>
  );
}
