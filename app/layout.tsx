// src/app/layout.tsx

import type { Metadata } from "next";
// Importamos las fuentes Montserrat (cuerpo) y Lora (títulos)
import { Montserrat, Lora } from "next/font/google";
import "./globals.css"; // Esto importa Tailwind CSS
import { Cormorant_Garamond } from "next/font/google";

// Configuramos las fuentes para que Next.js las optimice
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: '--font-montserrat' // Usaremos esta variable en el CSS/JSX
});
const lora = Lora({
  subsets: ["latin"],
  variable: '--font-lora' // Usaremos esta variable en el CSS/JSX
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Styling by Mariely",
  description: "Servicios profesionales de estética y belleza.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Aplicamos las clases de fuentes como variables CSS a todo el HTML
    <html lang="es" className={`${montserrat.variable} ${lora.variable} ${cormorant.variable}`}>
      <body>{children}</body>
    </html>
  );
}