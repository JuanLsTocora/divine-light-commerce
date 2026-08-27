import { Link } from "@tanstack/react-router";
import { Search, ShoppingCart, Menu, X, Lock } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart";

export function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const links = [
    { to: "/", label: "Inicio" },
    { to: "/catalogo", label: "Catálogo" },
    { to: "/nosotros", label: "Nosotros" },
    { to: "/ubicacion", label: "Ubicación" },
    { to: "/contacto", label: "Contacto" },
    { to: "/carrito", label: "Mi pedido" },
  ] as const;

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[color-mix(in_oklab,var(--ivory)_92%,transparent)] border-b border-[color-mix(in_oklab,var(--gold)_30%,transparent)]">
      {/* Fila superior: logo + navegación horizontal + acciones */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-20 flex items-center gap-4">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Abrir menú"
          aria-expanded={open}
          className="lg:hidden w-11 h-11 rounded-full border border-gold/40 text-burgundy flex items-center justify-center hover:bg-gold hover:text-ivory transition"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-11 h-11 rounded-full bg-gradient-gold flex items-center justify-center shadow-warm">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-burgundy">
              <path d="M12 2 V22 M5 9 H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="font-serif text-base xl:text-lg text-burgundy">Artículos Religiosos Getsemaní</div>
            <div className="text-[10px] tracking-[0.25em] uppercase text-gold">Artículos Religiosos</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 mx-auto">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="px-3 py-2 rounded-full text-sm text-burgundy/80 hover:text-burgundy hover:bg-cream transition-colors"
              activeProps={{ className: "text-gold bg-cream" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 ml-auto lg:ml-0">
          <Link
            to="/admin"
            className="hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded-full border border-gold/50 text-burgundy text-xs tracking-wide hover:bg-gradient-gold hover:text-burgundy transition"
          >
            <Lock className="w-3.5 h-3.5" /> Administrador
          </Link>

          <Link to="/carrito" className="relative group" aria-label="Ver carrito">
            <ShoppingCart className="w-6 h-6 text-burgundy group-hover:text-gold transition-colors" />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-burgundy text-ivory text-[10px] font-semibold w-5 h-5 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Barra de búsqueda horizontal */}
      <div className="border-t border-gold/20 bg-cream/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3">
          <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-burgundy/50" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Buscar artículos sagrados…"
                className="w-full h-11 pl-11 pr-4 rounded-full bg-ivory border border-border focus:outline-none focus:border-gold text-sm"
              />
            </div>
            <Link
              to="/catalogo"
              search={undefined as never}
              className="h-11 px-6 rounded-full bg-burgundy text-ivory text-sm flex items-center hover:bg-gradient-gold hover:text-burgundy transition"
            >
              Buscar
            </Link>
          </form>
        </div>
      </div>

      {open && (
        <>
          <div className="fixed inset-0 top-20 bg-burgundy/20 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
          <nav className="absolute left-0 right-0 border-t border-gold/25 bg-cream shadow-warm lg:hidden">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] tracking-[0.3em] uppercase text-gold">Navegación</span>
                <button onClick={() => setOpen(false)} aria-label="Cerrar menú" className="text-burgundy/60 hover:text-gold">
                  <X className="w-4 h-4" />
                </button>
              </div>
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="py-3 border-b border-gold/15 font-serif text-lg text-burgundy hover:text-gold transition-colors"
                  activeProps={{ className: "text-gold" }}
                  activeOptions={{ exact: l.to === "/" }}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center gap-2 h-11 px-5 rounded-full border border-gold/50 text-burgundy text-sm w-fit"
              >
                <Lock className="w-4 h-4" /> Administrador
              </Link>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
