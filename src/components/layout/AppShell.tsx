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
      {/* Navegación fija superior para escritorio y tablet */}
      <header className="sticky top-0 z-30 border-b border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-canvas)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="flex items-baseline gap-2 rounded-[var(--cinara-radius-sm)] px-1 py-0.5"
            >
              <span className="font-editorial text-2xl font-semibold tracking-tight text-[var(--cinara-ink-primary)]">
                CINARA
              </span>
              <span className="hidden text-[11px] font-medium tracking-[0.14em] text-[var(--cinara-ink-muted)] uppercase sm:inline">
                Archivo vivo
              </span>
            </Link>

            <nav aria-label="Navegación principal" className="hidden md:block">
              <ul className="flex items-center gap-1">
                {DESKTOP_NAV_ITEMS.map((item) => {
                  const active = isRouteActive(currentPath, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`inline-flex min-h-10 items-center gap-1.5 rounded-[var(--cinara-radius-md)] px-3 py-1.5 text-sm font-medium transition-colors ${
                          active
                            ? "bg-[var(--cinara-bg-subtle)] text-[var(--cinara-ink-primary)]"
                            : "text-[var(--cinara-ink-secondary)] hover:bg-[var(--cinara-bg-surface)] hover:text-[var(--cinara-ink-primary)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {item.badge ? (
                          <span className="rounded-full border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] px-1.5 py-0.2 text-[10px] font-medium text-[var(--cinara-ink-muted)]">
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

          <div className="flex items-center gap-2">
            <span className="hidden rounded-full border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] px-2.5 py-1 text-xs text-[var(--cinara-ink-muted)] lg:inline-flex">
              Prototipo Sprint 0
            </span>
            <Link
              href="/perfil/clara-mendoza"
              aria-current={
                isRouteActive(currentPath, "/perfil") ? "page" : undefined
              }
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] px-3.5 py-1.5 text-sm font-medium text-[var(--cinara-ink-primary)] transition-colors hover:bg-[var(--cinara-bg-surface)]"
            >
              <ProfileIcon className="h-4 w-4 text-[var(--cinara-accent-primary)]" />
              <span>Clara Mendoza</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main
        id="contenido-principal"
        className="mx-auto w-full max-w-6xl px-4 pt-6 pb-24 sm:px-6 md:py-8"
      >
        {children}
      </main>

      {/* Pie editorial discreto en escritorio */}
      <footer className="hidden border-t border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)]/70 py-6 md:block">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-[var(--cinara-ink-muted)]">
          <p>
            CINARA · Archivo cinematográfico vivo · Prototipo visual Sprint 0 con datos ficticios originales.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/comunidades" className="hover:underline">
              Comunidades
            </Link>
            <Link href="/buscar" className="hover:underline">
              Buscar
            </Link>
            <Link href="/notificaciones" className="hover:underline">
              Notificaciones
            </Link>
          </div>
        </div>
      </footer>

      {/* Barra inferior fija para móvil */}
      <nav
        aria-label="Barra de navegación móvil"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)]/95 backdrop-blur-sm md:hidden"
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
                      ? "text-[var(--cinara-accent-primary)]"
                      : "text-[var(--cinara-ink-secondary)] hover:text-[var(--cinara-ink-primary)]"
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
