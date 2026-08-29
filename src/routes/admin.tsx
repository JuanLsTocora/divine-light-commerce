import { POS_LOGIN_PROCESS } from "@/config";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Lock } from "lucide-react";
import { Ornament } from "@/components/site/Ornament";
import { BackHome } from "@/components/site/BackHome";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Acceso Administrador – Artículos Religiosos Getsemaní" },
      { name: "description", content: "Inicio de sesión para el equipo administrador de la tienda Getsemaní." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Admin,
});

function Admin() {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Si viene con parámetro ?error=1 desde el backend de login
    const params = new URLSearchParams(window.location.search);
    if (params.get("error") === "1") {
      setHasError(true);
    }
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
        action={POS_LOGIN_PROCESS}
        method="POST"
        className="mt-10 rounded-lg border border-gold/40 bg-gradient-warm p-8 shadow-warm space-y-4"
      >
        <input type="hidden" name="origen" value="web" />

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
          className="w-full h-12 rounded-full bg-burgundy text-ivory hover:bg-gradient-gold hover:text-burgundy transition font-medium tracking-wide shadow-sm"
        >
          Iniciar sesión en POS
        </button>

        <p className="text-[11px] text-center text-muted-foreground pt-2">
          ¿Eres cliente?{" "}
          <Link to="/catalogo" className="text-gold hover:underline">
            Ir al catálogo
          </Link>
        </p>
      </form>

      <BackHome />
    </div>
  );
}
