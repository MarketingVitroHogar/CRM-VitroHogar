"use client";

import { useState } from "react";
import clsx from "clsx";
import { Logo } from "@/components/ui/Logo";
import { Casita } from "@/components/gimmick/Casita";
import { ConGorro, FelicesFiestas, LucesNavidad, Nieve } from "@/components/navidad/Navidad";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { PW_NOTICE_DISMISSED_KEY } from "@/lib/accountEvents";
import { LOCK_MINUTES, LOGIN_INACTIVE, LOGIN_LOCKED, LOGIN_REMAINING_PREFIX } from "@/lib/loginLimits";

function loginErrorMessage(code: string): string {
  if (code === LOGIN_LOCKED) {
    return `Demasiados intentos fallidos. Por seguridad, el acceso a esta cuenta se bloqueó ${LOCK_MINUTES} minutos. Intenta de nuevo más tarde o pide ayuda a Coordinación.`;
  }
  if (code === LOGIN_INACTIVE) return "Tu cuenta está desactivada. Contacta a Coordinación para que la reactive.";
  if (code.startsWith(LOGIN_REMAINING_PREFIX)) {
    const left = Number(code.slice(LOGIN_REMAINING_PREFIX.length));
    return `Usuario o contraseña incorrectos. Te quedan ${left} intento${left === 1 ? "" : "s"} antes de un bloqueo temporal.`;
  }
  return "Usuario o contraseña incorrectos";
}

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [saluda, setSaluda] = useState(false); // el «¡Hola!» sale cuando la casita ya está en pantalla

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = await signIn("credentials", {
      username,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError(loginErrorMessage(result.error));
      return;
    }

    // Nueva sesión: el aviso de "cambiar contraseña" vuelve a mostrarse si aún no la ha cambiado.
    try {
      sessionStorage.removeItem(PW_NOTICE_DISMISSED_KEY);
    } catch {
      /* ignorar */
    }
    router.push("/inicio");
    router.refresh();
  }

  return (
    <div className="flex flex-1 items-center justify-center bg-slate-50 px-4 py-12">
      <Nieve />
      <div className="relative w-full max-w-sm">
        {/* La casita sale de detrás de la tarjeta y saluda. La tarjeta va encima (z-10) y la oculta mientras sube. */}
        <div className="pointer-events-none relative z-0 -mb-6 flex justify-center md:-mb-8">
          <Casita pose="saludo" animacion="asomar" alAparecer={() => setSaluda(true)} className="h-36 md:h-44" />
          <span
            className={clsx(
              "absolute bottom-16 right-0 whitespace-nowrap rounded-2xl border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 shadow-sm md:bottom-20",
              saluda ? "casita-globo" : "invisible",
            )}
          >
            ¡Hola!<span aria-hidden> 👋</span>
          </span>
        </div>
      <div className="relative z-10 w-full rounded-xl border border-slate-200 border-t-4 border-t-brand bg-white p-8 shadow-sm">
        <LucesNavidad className="absolute inset-x-2 top-0" />
        <ConGorro className="mx-auto mb-3 mt-1.5 w-64 max-w-full">
          <Logo alt="Vitro Hogar — Pisos, Azulejos, Baños" className="h-auto w-full" />
        </ConGorro>
        <h1 className="mb-6 text-center text-sm font-medium text-slate-500">CRM de seguimiento de leads</h1>
        <FelicesFiestas className="-mt-4 mb-5 text-center" />

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="username" className="mb-1 block text-sm font-medium text-slate-700">
              Usuario
            </label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-slate-700">
              Contraseña
            </label>
            <PasswordInput
              id="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-dark disabled:opacity-60"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </div>
      </div>
    </div>
  );
}
