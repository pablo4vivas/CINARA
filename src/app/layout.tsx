import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "CINARA — Tu universo de cine, series y anime",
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
    <html data-scroll-behavior="smooth"
      lang="es"
      data-theme="dark-cinema"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} dark`}
    >
      <body className="antialiased selection:bg-blue-600/30 selection:text-slate-100">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--cinara-accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--cinara-ink-on-accent)]"
        >
          Saltar al contenido principal
        </a>
        {children}
      </body>
    </html>
  );
}
