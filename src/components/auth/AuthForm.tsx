"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type AuthMode = "login" | "signup" | "forgot";

function mapAuthError(message: string, mode: AuthMode): string {
  const lower = message.toLowerCase();
  if (lower.includes("email not confirmed")) {
    return "Tu correo aún no está confirmado. Revisá tu bandeja de entrada o carpeta de spam antes de iniciar sesión.";
  }
  if (lower.includes("user already registered") || lower.includes("already registered")) {
    return "Ese correo ya está registrado. Probá iniciar sesión o recuperar tu contraseña.";
  }
  if (lower.includes("password should be at least")) {
    return "La contraseña debe tener al menos 6 caracteres.";
  }
  if (lower.includes("invalid login credentials")) {
    return mode === "login"
      ? "Correo o contraseña incorrectos. Verificá tus datos o recuperá tu contraseña."
      : "No se pudieron validar las credenciales.";
  }
  return message;
}

export function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function syncProfileRow(
    supabase: ReturnType<typeof createClient>,
    userId: string,
    fallbackUsername: string,
    fallbackDisplayName: string,
  ) {
    const cleanHandle = fallbackUsername
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "");
    if (!cleanHandle) return;

    await supabase.from("profiles").upsert(
      {
        id: userId,
        username: cleanHandle,
        display_name: fallbackDisplayName.trim() || cleanHandle,
        is_private: false,
      },
      { onConflict: "id", ignoreDuplicates: false },
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const supabase = createClient();
      const cleanEmail = email.trim().toLowerCase();

      if (mode === "forgot") {
        if (!cleanEmail) {
          setErrorMsg("Escribí el correo con el que registraste tu cuenta.");
          return;
        }

        const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
          redirectTo: `${window.location.origin}/actualizar-contrasena`,
        });

        if (error) {
          setErrorMsg(mapAuthError(error.message, "forgot"));
        } else {
          setSuccessMsg(
            "Te enviamos un enlace a tu correo electrónico para restablecer tu contraseña. Revisá tu bandeja de entrada o spam.",
          );
        }
        return;
      }

      if (mode === "signup") {
        const cleanUsername = username
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9_-]/g, "");

        if (cleanUsername.length < 3) {
          setErrorMsg(
            "El nombre de usuario debe tener al menos 3 caracteres (letras, números, - o _).",
          );
          return;
        }

        const finalDisplayName = displayName.trim() || cleanUsername;

        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/inicio`,
            data: {
              username: cleanUsername,
              display_name: finalDisplayName,
            },
          },
        });

        if (error) {
          setErrorMsg(mapAuthError(error.message, "signup"));
          return;
        }

        if (data.user && data.session) {
          await syncProfileRow(supabase, data.user.id, cleanUsername, finalDisplayName);
          router.push("/inicio");
          router.refresh();
          return;
        }

        setSuccessMsg(
          "¡Cuenta creada! Revisá tu correo electrónico para confirmar tu dirección y entrar a CINARA.",
        );
        return;
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });

      if (error) {
        setErrorMsg(mapAuthError(error.message, "login"));
        return;
      }

      if (data.user) {
        const fallbackHandle = cleanEmail.split("@")[0] || "usuario";
        const metaUsername =
          typeof data.user.user_metadata?.username === "string" && data.user.user_metadata.username.trim()
            ? data.user.user_metadata.username.trim()
            : fallbackHandle;
        const metaDisplayName =
          typeof data.user.user_metadata?.display_name === "string" && data.user.user_metadata.display_name.trim()
            ? data.user.user_metadata.display_name.trim()
            : metaUsername;
        await syncProfileRow(supabase, data.user.id, metaUsername, metaDisplayName);
      }

      router.push("/inicio");
      router.refresh();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      setErrorMsg(
        msg.includes("NEXT_PUBLIC_SUPABASE")
          ? "Faltan configurar las variables de Supabase en .env.local."
          : "No se pudo conectar con el servicio de autenticación. Revisá tu conexión y configuración.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#121218]/90 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-8">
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
              ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.25)]"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          Crear cuenta
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "login" || mode === "forgot"}
          onClick={() => {
            setMode("login");
            setErrorMsg(null);
            setSuccessMsg(null);
          }}
          className={`min-h-10 rounded-full text-sm font-bold transition-all ${
            mode === "login" || mode === "forgot"
              ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.25)]"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          Iniciar sesión
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {mode === "forgot" ? (
          <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 px-4 py-3 text-xs leading-relaxed text-zinc-200">
            Ingresá el correo electrónico con el que creaste tu cuenta y te enviaremos un enlace seguro para elegir una nueva contraseña.
          </div>
        ) : null}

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
                placeholder="Ej. Valeria Mendoza"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500"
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
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500"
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
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500"
          />
        </div>

        {mode !== "forgot" ? (
          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="auth-password" className="block text-xs font-semibold text-zinc-300">
                Contraseña
              </label>
              {mode === "login" ? (
                <button
                  type="button"
                  onClick={() => {
                    setMode("forgot");
                    setErrorMsg(null);
                    setSuccessMsg(null);
                  }}
                  className="text-xs font-semibold text-blue-400 transition-colors hover:text-blue-300"
                >
                  ¿Olvidaste tu contraseña?
                </button>
              ) : null}
            </div>
            <input
              id="auth-password"
              type="password"
              required
              minLength={6}
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500"
            />
          </div>
        ) : null}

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
          {loading
            ? "Conectando..."
            : mode === "forgot"
              ? "Enviar enlace de recuperación"
              : mode === "signup"
                ? "Crear mi cuenta en CINARA"
                : "Entrar a CINARA"}
        </button>

        {mode === "forgot" ? (
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setErrorMsg(null);
              setSuccessMsg(null);
            }}
            className="w-full pt-1 text-center text-xs font-semibold text-zinc-400 transition-colors hover:text-white"
          >
            ← Volver a iniciar sesión
          </button>
        ) : null}
      </form>
    </div>
  );
}
