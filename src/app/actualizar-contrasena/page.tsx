"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { createClient } from "@/lib/supabase/client";

export default function ActualizarContrasenaPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [readySession, setReadySession] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function prepareRecoverySession() {
      try {
        const supabase = createClient();
        const url = new URL(window.location.href);
        const code = url.searchParams.get("code");

        if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error && active) {
            setErrorMsg(
              "El enlace de recuperación expiró o ya fue utilizado. Solicita uno nuevo desde Acceso.",
            );
            return;
          }
        }

        const { data } = await supabase.auth.getSession();
        if (active && data.session) {
          setReadySession(true);
        }
      } catch {
        if (active) {
          setErrorMsg("Revisa la configuración de autenticación en tu entorno.");
        }
      }
    }
    prepareRecoverySession();
    return () => {
      active = false;
    };
  }, []);

  async function handleUpdatePassword(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (password.length < 6) {
      setErrorMsg("La nueva contraseña debe tener al menos 6 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Las contraseñas no coinciden. Verifica ambos campos.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password });

      if (error) {
        setErrorMsg(
          error.message ||
            "No se pudo actualizar la contraseña. Abre el enlace más reciente desde tu correo.",
        );
      } else {
        setReadySession(true);
        setSuccessMsg("¡Contraseña actualizada! Redirigiendo a tu inicio...");
        setTimeout(() => {
          router.push("/inicio");
          router.refresh();
        }, 1200);
      }
    } catch {
      setErrorMsg("Error de conexión al actualizar la contraseña.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-md py-8 lg:py-14">
        <div className="rounded-3xl border border-white/12 bg-[#121218]/90 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-8">
          <p className="font-mono text-xs font-bold tracking-[0.18em] text-blue-400 uppercase">
            Seguridad de cuenta · {readySession ? "Enlace verificado" : "Recuperación"}
          </p>
          <h1 className="font-editorial mt-2 text-2xl font-bold text-white sm:text-3xl">
            Nueva contraseña
          </h1>
          <p className="mt-2 text-sm text-zinc-300">
            Elige una nueva contraseña para recuperar el acceso a tu cuenta en CINARA.
          </p>

          <form onSubmit={handleUpdatePassword} className="mt-6 space-y-4">
            <div>
              <label htmlFor="new-password" className="block text-xs font-semibold text-zinc-300">
                Nueva contraseña
              </label>
              <input
                id="new-password"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label htmlFor="confirm-password" className="block text-xs font-semibold text-zinc-300">
                Confirmar contraseña
              </label>
              <input
                id="confirm-password"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repite tu nueva contraseña"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500"
              />
            </div>

            {errorMsg ? (
              <p
                role="alert"
                className="rounded-xl border border-rose-500/30 bg-rose-500/15 px-3.5 py-2.5 text-xs font-medium text-rose-200"
              >
                {errorMsg}
              </p>
            ) : null}

            {successMsg ? (
              <p
                role="status"
                className="rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-3.5 py-2.5 text-xs font-medium text-emerald-200"
              >
                {successMsg}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-[0_0_25px_rgba(59,130,246,0.3)] transition-all hover:bg-blue-500 disabled:opacity-60"
            >
              {loading ? "Guardando..." : "Guardar nueva contraseña"}
            </button>
          </form>

          <div className="mt-5 text-center">
            <Link
              href="/acceso"
              className="text-xs font-semibold text-zinc-400 transition-colors hover:text-white"
            >
              ← Volver a Acceso
            </Link>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
