"use client";

import Link from "next/link";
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
          (authUser.user_metadata?.username as string | undefined) || "clara-mendoza";
        setUser({ displayName, username });
      } catch {
        // Fallback en entornos sin Supabase
      }
    }
    loadSession();
    return () => {
      mounted = false;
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
    <div className="min-h-screen bg-[var(--cinara-bg-canvas)] text-[var(--cinara-ink-primary)]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#09090b]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-7">
            <Link href="/" className="group flex items-center gap-2.5 rounded-full px-1 py-0.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 font-mono text-xs font-black text-zinc-950 shadow-[0_0_16px_rgba(245,158,11,0.45)] transition-transform group-hover:scale-105">
                C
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
                            ? "bg-amber-400 text-zinc-950 font-semibold shadow-[0_0_20px_rgba(251,191,36,0.25)]"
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
                  className="inline-flex min-h-10 items-center gap-2.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-1.5 text-sm font-semibold text-white transition-all hover:border-amber-400"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-zinc-950">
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
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 text-sm font-bold text-zinc-950 shadow-[0_0_20px_rgba(251,191,36,0.25)] transition-all hover:bg-amber-300"
              >
                <ProfileIcon className="h-4 w-4" />
                <span>Entrar / Registro</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      <main id="contenido-principal" className="mx-auto w-full max-w-7xl px-4 pt-6 pb-24 sm:px-6 md:py-10">
        {children}
      </main>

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
                  className={`flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-medium transition-colors ${active ? "text-amber-400" : "text-zinc-400 hover:text-white"}`}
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
