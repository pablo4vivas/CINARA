"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type AuthMode = "login" | "signup";

export function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const supabase = createClient();

      if (mode === "signup") {
        const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
        if (cleanUsername.length < 3) {
          setErrorMsg("El nombre de usuario debe tener al menos 3 caracteres (letras, números, - o _).");
          setLoading(false);
          return;
        }

        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              username: cleanUsername,
              display_name: displayName.trim() || cleanUsername,
            },
          },
        });

        if (error) {
          setErrorMsg(error.message);
        } else if (data.session) {
          router.push("/inicio");
          router.refresh();
        } else {
          setSuccessMsg(
            "¡Cuenta creada! Revisa tu correo electrónico para confirmar tu dirección y entrar a CINARA.",
          );
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) {
          setErrorMsg("Correo o contraseña incorrectos. Verifica tus datos e intenta de nuevo.");
        } else {
          router.push("/inicio");
          router.refresh();
        }
      }
    } catch {
      setErrorMsg("No se pudo conectar con el servicio de autenticación. Revisa tu configuración.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#121218]/90 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-8">
      {/* Selector de modo */}
      <div
        role="tablist"
        aria-label="Modo de acceso"
        className="grid grid-cols-2 gap-1.5 rounded-full border border-white/10 bg-white/[0.03] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "signup"}
          onClick={() => {
            setMode("signup");
            setErrorMsg(null);
            setSuccessMsg(null);
          }}
          className={`min-h-10 rounded-full text-sm font-bold transition-all ${
            mode === "signup"
              ? "bg-amber-400 text-zinc-950 shadow-[0_0_20px_rgba(251,191,36,0.25)]"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          Crear cuenta
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "login"}
          onClick={() => {
            setMode("login");
            setErrorMsg(null);
            setSuccessMsg(null);
          }}
          className={`min-h-10 rounded-full text-sm font-bold transition-all ${
            mode === "login"
              ? "bg-amber-400 text-zinc-950 shadow-[0_0_20px_rgba(251,191,36,0.25)]"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          Iniciar sesión
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {mode === "signup" ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="auth-display-name" className="block text-xs font-semibold text-zinc-300">
                Nombre visible
              </label>
              <input
                id="auth-display-name"
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Ej. Pablo Vivas"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400"
              />
            </div>

            <div>
              <label htmlFor="auth-username" className="block text-xs font-semibold text-zinc-300">
                Usuario (@handle)
              </label>
              <input
                id="auth-username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="ej. pablovivas"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400"
              />
            </div>
          </div>
        ) : null}

        <div>
          <label htmlFor="auth-email" className="block text-xs font-semibold text-zinc-300">
            Correo electrónico
          </label>
          <input
            id="auth-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@correo.com"
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400"
          />
        </div>

        <div>
          <label htmlFor="auth-password" className="block text-xs font-semibold text-zinc-300">
            Contraseña
          </label>
          <input
            id="auth-password"
            type="password"
            required
            minLength={6}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mínimo 6 caracteres"
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400"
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
          className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-zinc-950 shadow-[0_0_25px_rgba(251,191,36,0.3)] transition-all hover:bg-amber-300 disabled:opacity-60"
        >
          {loading
            ? "Conectando..."
            : mode === "signup"
              ? "Crear mi cuenta en CINARA"
              : "Entrar a CINARA"}
        </button>
      </form>
    </div>
  );
}
