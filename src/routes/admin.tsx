import { getPosLoginProcessUrl, getPosUrl, POS_LOGIN_PROCESS } from "@/config";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Lock, ExternalLink, ShieldCheck } from "lucide-react";
import { Ornament } from "@/components/site/Ornament";
import { BackHome } from "@/components/site/BackHome";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Acceso Administrador — Artículos Religiosos Getsemaní" },
      { name: "description", content: "Inicio de sesión para el equipo administrador de la tienda Getsemaní." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Admin,
});

function Admin() {
  const [hasError, setHasError] = useState(false);
  const [actionUrl, setActionUrl] = useState<string>(POS_LOGIN_PROCESS);
  const [posUrl, setPosUrl] = useState<string>(getPosUrl());
  const [returnUrl, setReturnUrl] = useState<string>("");

  useEffect(() => {
    // Si viene con parámetro ?error=1 desde el backend de login
    const params = new URLSearchParams(window.location.search);
    if (params.get("error") === "1") {
      setHasError(true);
    }
    setActionUrl(getPosLoginProcessUrl());
    setPosUrl(getPosUrl());
    setReturnUrl(window.location.href);
  }, []);

  return (
    <div className="mx-auto max-w-md px-6 py-24">
      <div className="text-center">
        <div className="w-14 h-14 rounded-full bg-gradient-gold mx-auto flex items-center justify-center shadow-warm">
          <Lock className="w-6 h-6 text-burgundy" />
        </div>
        <h1 className="mt-6 font-serif text-4xl text-burgundy">Acceso Administrador</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Ingresa tus credenciales para acceder directamente al sistema POS.
        </p>
        <div className="mt-5">
          <Ornament />
        </div>
      </div>

      <form
        action={actionUrl}
        method="POST"
        className="mt-10 rounded-lg border border-gold/40 bg-gradient-warm p-8 shadow-warm space-y-4"
      >
        <input type="hidden" name="origen" value="web" />
        <input type="hidden" name="return_url" value={returnUrl} />

        <div>
          <label className="block text-xs font-medium text-burgundy mb-1">Usuario</label>
          <input
            required
            name="usuario"
            type="text"
            placeholder="Usuario del administrador"
            className="w-full h-11 px-4 rounded-md bg-cream border border-border focus:outline-none focus:border-gold text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-burgundy mb-1">Contraseña</label>
          <input
            required
            name="password"
            type="password"
            placeholder="••••••••"
            className="w-full h-11 px-4 rounded-md bg-cream border border-border focus:outline-none focus:border-gold text-sm"
          />
        </div>

        {hasError && (
          <div className="p-3 rounded bg-red-50 border border-red-200">
            <p className="text-xs text-destructive text-center font-medium">
              Usuario o contraseña incorrectos. Por favor intenta de nuevo.
            </p>
          </div>
        )}

        <button
          type="submit"
          className="w-full h-12 rounded-full bg-burgundy text-ivory hover:bg-gradient-gold hover:text-burgundy transition font-medium tracking-wide shadow-sm cursor-pointer"
        >
          Iniciar sesión en POS
        </button>

        <div className="pt-2 text-center space-y-3">
          <a
            href={posUrl}
            className="inline-flex items-center gap-1.5 text-xs text-burgundy/80 hover:text-burgundy font-medium hover:underline"
          >
            <span>Ingresar directo desde la pantalla del POS</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <p className="text-[11px] text-muted-foreground">
            ¿Eres cliente?{" "}
            <Link to="/catalogo" className="text-gold hover:underline">
              Ir al catálogo
            </Link>
          </p>
        </div>

        <div className="pt-4 border-t border-gold/30 text-center">
          <p className="text-[11px] text-burgundy/80 flex items-center justify-center gap-1.5 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
            <span>Sistema protegido bajo la <strong>Ley 1273 de 2009</strong> (Delitos Informáticos) y <strong>Ley 1581 de 2012</strong>. Acceso exclusivo para personal autorizado.</span>
          </p>
        </div>
      </form>

      <BackHome />
    </div>
  );
}