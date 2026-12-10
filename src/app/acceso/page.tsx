import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/AuthForm";
import { AppShell } from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: "Acceso",
  description: "Inicia sesión o crea tu cuenta en CINARA para registrar tus películas, series y anime.",
};

export default function AccesoPage() {
  return (
    <AppShell>
      <div className="mx-auto grid max-w-5xl items-center gap-10 py-4 lg:grid-cols-[1fr_1.05fr] lg:py-10">
        {/* Columna narrativa */}
        <div className="space-y-5">
          <p className="font-mono text-xs font-bold tracking-[0.18em] text-amber-400 uppercase">
            Identidad · Sprint 1
          </p>
          <h1 className="font-editorial text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Tu órbita audiovisual, sin ruido ni algoritmos de pago.
          </h1>
          <p className="text-base leading-relaxed text-zinc-300">
            Crea tu cuenta en CINARA para construir tu archivo personal de películas, series y anime, guardar tu historial y votar con peso comunitario real.
          </p>

          <ul className="space-y-2.5 pt-2 text-sm text-zinc-400">
            <li className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span>Un voto por cuenta, separado de la crítica profesional.</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              <span>Control total sobre tu perfil público o privado.</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>Spoilers protegidos por defecto en cada conversación.</span>
            </li>
          </ul>

          <div className="pt-2">
            <Link
              href="/"
              className="text-xs font-semibold text-zinc-400 transition-colors hover:text-amber-300"
            >
              ← Volver a la portada
            </Link>
          </div>
        </div>

        {/* Columna del formulario */}
        <AuthForm />
      </div>
    </AppShell>
  );
}
