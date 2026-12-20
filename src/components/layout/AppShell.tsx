"use client";

import Link from "next/link";
import { CosmicBackdrop } from "./CosmicBackdrop";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { createClient } from "@/lib/supabase/client";
import { ExploreIcon, FeedIcon, HomeIcon, ProfileIcon, SearchIcon } from "./NavIcons";

const DESKTOP_NAV = [
  { href: "/", label: "Portada" },
  { href: "/inicio", label: "Para ti" },
  { href: "/explorar", label: "Explorar" },
  { href: "/comunidades", label: "Comunidades", badge: "Pronto" },
  { href: "/buscar", label: "Buscar", badge: "Pronto" },
  { href: "/notificaciones", label: "Notificaciones", badge: "Pronto" },
];

const MOBILE_NAV = [
  { href: "/", label: "Portada", icon: HomeIcon },
  { href: "/inicio", label: "Para ti", icon: FeedIcon },
  { href: "/explorar", label: "Explorar", icon: ExploreIcon },
  { href: "/buscar", label: "Buscar", icon: SearchIcon },
  { href: "/acceso", label: "Cuenta", icon: ProfileIcon },
];

function isRouteActive(currentPath: string, href: string): boolean {
  return href === "/" ? currentPath === "/" : currentPath === href || currentPath.startsWith(`${href}/`);
}

export function AppShell({ children, activePath }: { children: ReactNode; activePath?: string }) {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const currentPath = activePath ?? pathname;
  const [user, setUser] = useState<{ displayName: string; username: string } | null>(null);

  useEffect(() => {
    let mounted = true;
    async function loadSession() {
      try {
        const supabase = createClient();
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (!mounted || !authUser) return;
        const displayName =
          (authUser.user_metadata?.display_name as string | undefined) ||
          authUser.email?.split("@")[0] ||
          "Usuario";
        const username =
          (authUser.user_metadata?.username as string | undefined) || "mi-perfil";
        setUser({ displayName, username });
      } catch {
        // Fallback en entornos sin Supabase
      }
    }
    loadSession();

    let unsubscribe: (() => void) | undefined;
    try {
      const supabase = createClient();
      const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
        if (!mounted) return;
        const authUser = session?.user;
        if (!authUser) {
          setUser(null);
          return;
        }
        const displayName =
          (authUser.user_metadata?.display_name as string | undefined) ||
          authUser.email?.split("@")[0] ||
          "Usuario";
        const username =
          (authUser.user_metadata?.username as string | undefined) || "mi-perfil";
        setUser({ displayName, username });
      });
      unsubscribe = () => sub.subscription.unsubscribe();
    } catch {
      // Fallback
    }

    return () => {
      mounted = false;
      unsubscribe?.();
    };
  }, []);

  async function handleSignOut() {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      setUser(null);
      router.push("/");
      router.refresh();
    } catch {
      // Ignorar
    }
  }

  return (
    <div className="relative min-h-screen bg-transparent text-[var(--cinara-ink-primary)]">
      <CosmicBackdrop />
      <header className="relative z-10 sticky top-0 z-30 border-b border-white/10 bg-[#09090b]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-7">
            <Link href="/" className="group flex items-center gap-2.5 rounded-full px-1 py-0.5">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-950 ring-1 ring-amber-300/50 shadow-[0_0_18px_rgba(168,85,247,0.45)] transition-transform duration-300 group-hover:scale-105">
                <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
                  <circle cx="16" cy="16" r="10.5" stroke="url(#cinaraLogoRing)" strokeWidth="2.2" strokeDasharray="48 14" />
                  <ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(-28 16 16)" stroke="#fde68a" strokeOpacity="0.75" strokeWidth="1.2" />
                  <path d="M16 10.5L17.3 14.7L21.5 16L17.3 17.3L16 21.5L14.7 17.3L10.5 16L14.7 14.7L16 10.5Z" fill="#fef3c7" />
                  <defs>
                    <linearGradient id="cinaraLogoRing" x1="4" y1="4" x2="28" y2="28">
                      <stop offset="0%" stopColor="#fde68a" />
                      <stop offset="50%" stopColor="#c084fc" />
                      <stop offset="100%" stopColor="#60a5fa" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              <span className="font-editorial text-2xl font-bold tracking-tight text-white">CINARA</span>
            </Link>

            <nav aria-label="Navegación principal" className="hidden md:block">
              <ul className="flex items-center gap-1 rounded-full border border-white/8 bg-white/[0.03] p-1">
                {DESKTOP_NAV.map((item) => {
                  const active = isRouteActive(currentPath, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                          active
                            ? "bg-blue-600 text-white font-semibold shadow-[0_0_20px_rgba(59, 130, 246,0.25)]"
                            : "text-zinc-300 hover:bg-white/8 hover:text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        {item.badge ? (
                          <span className={`rounded-full px-1.5 py-0.2 font-mono text-[9px] font-bold uppercase ${active ? "bg-zinc-950/15 text-zinc-950" : "border border-white/10 bg-white/5 text-zinc-400"}`}>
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
            {user ? (
              <>
                <Link
                  href={`/perfil/${user.username}`}
                  className="inline-flex min-h-10 items-center gap-2.5 rounded-full border border-blue-500/35 bg-blue-500/10 px-4 py-1.5 text-sm font-semibold text-white transition-all hover:border-blue-500"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                    {user.displayName.charAt(0).toUpperCase()}
                  </span>
                  <span>{user.displayName}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex min-h-10 items-center rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-zinc-300 transition-colors hover:border-rose-400/50 hover:text-rose-200"
                >
                  Salir
                </button>
              </>
            ) : (
              <Link
                href="/acceso"
                aria-current={isRouteActive(currentPath, "/acceso") ? "page" : undefined}
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-blue-600 px-4 py-1.5 text-sm font-bold text-white shadow-[0_0_20px_rgba(59, 130, 246,0.25)] transition-all hover:bg-amber-300"
              >
                <ProfileIcon className="h-4 w-4" />
                <span>Entrar / Registro</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      <main id="contenido-principal" className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-6 pb-24 sm:px-6 md:py-10">
        {children}
      </main>
      <footer className="mx-auto mt-14 flex w-full max-w-6xl flex-col items-center justify-between gap-3 border-t border-[var(--cinara-border-subtle)] px-4 pb-24 pt-6 text-xs text-[var(--cinara-ink-muted)] sm:flex-row sm:px-6 lg:pb-8">
        <p>© 2026 CINARA · Catálogo editorial con trazabilidad de datos.</p>
        <div className="flex items-center gap-4">
          <Link href="/explorar" className="hover:text-[var(--cinara-ink-primary)] hover:underline">Explorar</Link>
          <Link href="/licencias" className="hover:text-[var(--cinara-ink-primary)] hover:underline">Procedencia y licencias</Link>
          <Link href="/acceso" className="hover:text-[var(--cinara-ink-primary)] hover:underline">Cuenta</Link>
        </div>
      </footer>

      <nav aria-label="Barra de navegación móvil" className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#09090b]/90 backdrop-blur-xl md:hidden">
        <ul className="grid grid-cols-5">
          {MOBILE_NAV.map((item) => {
            const href = user && item.href === "/acceso" ? `/perfil/${user.username}` : item.href;
            const label = user && item.href === "/acceso" ? "Perfil" : item.label;
            const active = isRouteActive(currentPath, href);
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-medium transition-colors ${active ? "text-blue-400" : "text-zinc-400 hover:text-white"}`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="truncate">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
