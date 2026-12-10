"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  ExploreIcon,
  FeedIcon,
  HomeIcon,
  ProfileIcon,
  SearchIcon,
} from "./NavIcons";

interface NavLinkItem {
  href: string;
  label: string;
  badge?: string;
}

const DESKTOP_NAV_ITEMS: NavLinkItem[] = [
  { href: "/", label: "Portada" },
  { href: "/inicio", label: "Para ti" },
  { href: "/explorar", label: "Explorar" },
  { href: "/comunidades", label: "Comunidades", badge: "Pronto" },
  { href: "/buscar", label: "Buscar", badge: "Pronto" },
  { href: "/notificaciones", label: "Notificaciones", badge: "Pronto" },
];

const MOBILE_NAV_ITEMS: Array<
  NavLinkItem & { icon: (props: { className?: string }) => ReactNode }
> = [
  { href: "/", label: "Portada", icon: HomeIcon },
  { href: "/inicio", label: "Para ti", icon: FeedIcon },
  { href: "/explorar", label: "Explorar", icon: ExploreIcon },
  { href: "/buscar", label: "Buscar", icon: SearchIcon },
  { href: "/perfil/clara-mendoza", label: "Perfil", icon: ProfileIcon },
];

function isRouteActive(currentPath: string, href: string): boolean {
  if (href === "/") {
    return currentPath === "/";
  }
  return currentPath === href || currentPath.startsWith(`${href}/`);
}

interface AppShellProps {
  children: ReactNode;
  activePath?: string;
}

export function AppShell({ children, activePath }: AppShellProps) {
  const pathname = usePathname() ?? "/";
  const currentPath = activePath ?? pathname;

  return (
    <div className="min-h-screen bg-[var(--cinara-bg-canvas)] text-[var(--cinara-ink-primary)]">
      {/* Navegación fija superior estilo cristal cinematográfico */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#09090b]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-7">
            <Link
              href="/"
              className="group flex items-center gap-2.5 rounded-full px-1 py-0.5"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 font-mono text-xs font-black text-zinc-950 shadow-[0_0_16px_rgba(245,158,11,0.45)] transition-transform group-hover:scale-105">
                C
              </span>
              <span className="font-editorial text-2xl font-bold tracking-tight text-white">
                CINARA
              </span>
              <span className="hidden rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.16em] text-amber-400 uppercase sm:inline">
                LIVE
              </span>
            </Link>

            <nav aria-label="Navegación principal" className="hidden md:block">
              <ul className="flex items-center gap-1 rounded-full border border-white/8 bg-white/[0.03] p-1">
                {DESKTOP_NAV_ITEMS.map((item) => {
                  const active = isRouteActive(currentPath, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                          active
                            ? "bg-amber-400 text-zinc-950 font-semibold shadow-[0_0_20px_rgba(251,191,36,0.25)]"
                            : "text-zinc-300 hover:bg-white/8 hover:text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        {item.badge ? (
                          <span
                            className={`rounded-full px-1.5 py-0.2 font-mono text-[9px] font-bold uppercase ${
                              active
                                ? "bg-zinc-950/15 text-zinc-950"
                                : "border border-white/10 bg-white/5 text-zinc-400"
                            }`}
                          >
                            {item.badge}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/perfil/clara-mendoza"
              aria-current={
                isRouteActive(currentPath, "/perfil") ? "page" : undefined
              }
              className="group inline-flex min-h-10 items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-amber-400/50 hover:bg-white/10"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400/20 text-amber-300">
                <ProfileIcon className="h-3.5 w-3.5" />
              </span>
              <span>Clara Mendoza</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Contenido principal panorámico */}
      <main
        id="contenido-principal"
        className="mx-auto w-full max-w-7xl px-4 pt-6 pb-24 sm:px-6 md:py-10"
      >
        {children}
      </main>

      {/* Pie cinematográfico */}
      <footer className="hidden border-t border-white/10 bg-[#0c0c10] py-8 md:block">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-zinc-400">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <p>
              CINARA · Plataforma social de cine, series y anime · Base técnica activa.
            </p>
          </div>
          <div className="flex items-center gap-5 font-medium">
            <Link href="/explorar" className="transition-colors hover:text-amber-300">
              Explorar
            </Link>
            <Link href="/comunidades" className="transition-colors hover:text-amber-300">
              Comunidades
            </Link>
            <Link href="/buscar" className="transition-colors hover:text-amber-300">
              Buscar
            </Link>
          </div>
        </div>
      </footer>

      {/* Barra inferior fija para móvil */}
      <nav
        aria-label="Barra de navegación móvil"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#09090b]/90 backdrop-blur-xl md:hidden"
      >
        <ul className="grid grid-cols-5">
          {MOBILE_NAV_ITEMS.map((item) => {
            const active = isRouteActive(
              currentPath,
              item.href.startsWith("/perfil") ? "/perfil" : item.href,
            );
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-medium transition-colors ${
                    active
                      ? "text-amber-400"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="truncate">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
