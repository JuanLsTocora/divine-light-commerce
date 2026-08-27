import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Lock } from "lucide-react";
import { Ornament } from "@/components/site/Ornament";
import { BackHome } from "@/components/site/BackHome";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Acceso administrador · Artículos Religiosos Getsemaní" },
      { name: "description", content: "Inicio de sesión para el equipo administrador de la tienda Getsemaní." },
      { property: "og:title", content: "Acceso administrador · Getsemaní" },
      { property: "og:description", content: "Panel de acceso para el equipo de la tienda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Admin,
});

function Admin() {
  const [error, setError] = useState(false);

  return (
    <div className="mx-auto max-w-md px-6 py-24">
      <div className="text-center">
        <div className="w-14 h-14 rounded-full bg-gradient-gold mx-auto flex items-center justify-center shadow-warm">
          <Lock className="w-6 h-6 text-burgundy" />
        </div>
        <h1 className="mt-6 font-serif text-4xl text-burgundy">Acceso administrador</h1>
        <p className="mt-3 text-sm text-muted-foreground">Ingresa tus credenciales para gestionar la tienda.</p>
        <div className="mt-5"><Ornament /></div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          window.location.href = "http://localhost/PHP/Antigravity%20PRUEBA/GETSEMANI-SENA/getsemani/";
        }}
        className="mt-10 rounded-lg border border-gold/40 bg-gradient-warm p-8 shadow-warm space-y-3"
      >
        <input
          required
          type="text"
          placeholder="Usuario del administrador"
          className="w-full h-11 px-4 rounded-md bg-cream border border-border focus:outline-none focus:border-gold text-sm"
        />
        <input
          required
          type="password"
          placeholder="Contraseña"
          className="w-full h-11 px-4 rounded-md bg-cream border border-border focus:outline-none focus:border-gold text-sm"
        />
        {error && (
          <p className="text-xs text-destructive">
            Credenciales no válidas. El panel de administración aún no está habilitado.
          </p>
        )}
        <button className="w-full h-12 rounded-full bg-burgundy text-ivory hover:bg-gradient-gold hover:text-burgundy transition font-medium tracking-wide">
          Iniciar sesión
        </button>
        <p className="text-[11px] text-center text-muted-foreground">
          ¿Eres cliente?{" "}
          <Link to="/catalogo" className="text-gold hover:underline">Ir al catálogo</Link>
        </p>
      </form>
      <BackHome />
    </div>
  );
}
