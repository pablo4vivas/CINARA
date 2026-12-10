"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

interface InicioGreetingHeaderProps {
  fallbackDisplayName: string;
  fallbackUsername: string;
}

export function InicioGreetingHeader({
  fallbackDisplayName,
  fallbackUsername,
}: InicioGreetingHeaderProps) {
  const [displayName, setDisplayName] = useState(fallbackDisplayName);
  const [username, setUsername] = useState(fallbackUsername);

  useEffect(() => {
    let mounted = true;
    async function loadUser() {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (!mounted || !user) return;
        const name =
          (user.user_metadata?.display_name as string | undefined) ||
          user.email?.split("@")[0] ||
          fallbackDisplayName;
        const handle =
          (user.user_metadata?.username as string | undefined) || fallbackUsername;
        setDisplayName(name);
        setUsername(handle);
      } catch {
        // Mantiene fallback en pruebas
      }
    }
    loadUser();
    return () => {
      mounted = false;
    };
  }, [fallbackDisplayName, fallbackUsername]);

  return (
    <header className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-r from-[#14141e] via-[#101017] to-[#16131c] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.65)] sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-10 h-64 w-64 rounded-full bg-amber-500/15 blur-[90px]"
      />
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-bold tracking-[0.18em] text-amber-400 uppercase">
            Frecuencia personal · En vivo
          </p>
          <h1 className="font-editorial mt-2 text-3xl font-bold text-white sm:text-4xl">
            Hola, {displayName}. Tu feed «Para ti»
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-300">
            Equilibrio entre afinidad por tus gustos, diversidad de formatos y conversación real sin algoritmos de pago.
          </p>
        </div>
        <Link
          href={`/perfil/${username}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-zinc-950 shadow-[0_0_20px_rgba(251,191,36,0.25)] transition-transform hover:scale-[1.02] hover:bg-amber-300"
        >
          <span>Abrir mi biblioteca</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </header>
  );
}
