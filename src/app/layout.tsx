import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CINARA — Archivo cinematográfico vivo",
    template: "%s · CINARA",
  },
  description:
    "Plataforma audiovisual y social para descubrir películas, series y anime, registrar lo que ves y conversar en comunidad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-theme="ivory">
      <body className="antialiased selection:bg-[var(--cinara-bg-subtle)] selection:text-[var(--cinara-ink-primary)]">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--cinara-accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--cinara-ink-on-accent)]"
        >
          Saltar al contenido principal
        </a>
        {children}
      </body>
    </html>
  );
}
