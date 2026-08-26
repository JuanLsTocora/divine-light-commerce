import { Link } from "@tanstack/react-router";
import { Search, ShoppingCart, Menu, X } from "lucide-react";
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
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[color-mix(in_oklab,var(--ivory)_88%,transparent)] border-b border-[color-mix(in_oklab,var(--gold)_30%,transparent)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-20 flex items-center gap-4">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Abrir menú"
          aria-expanded={open}
          className="w-11 h-11 rounded-full border border-gold/40 text-burgundy flex items-center justify-center hover:bg-gold hover:text-ivory transition"
        >
          {open ? <Menu className="w-5 h-5 rotate-90 transition-transform" /> : <Menu className="w-5 h-5" />}
        </button>

        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-full bg-gradient-gold flex items-center justify-center shadow-warm">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-burgundy">
              <path d="M12 2 V22 M5 9 H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="font-serif text-xl text-burgundy">Artículos Religiosos Getsemaní</div>
            <div className="text-[10px] tracking-[0.25em] uppercase text-gold">Artículos Religiosos</div>
          </div>
        </Link>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="hidden lg:flex items-center flex-1 max-w-sm ml-auto"
        >
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-burgundy/50" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar artículos sagrados…"
              className="w-full h-10 pl-9 pr-3 rounded-full bg-cream border border-border focus:outline-none focus:border-gold text-sm"
            />
          </div>
        </form>

        <Link to="/carrito" className="relative ml-auto lg:ml-4 group">
          <ShoppingCart className="w-6 h-6 text-burgundy group-hover:text-gold transition-colors" />
          {count > 0 && (
            <span className="absolute -top-2 -right-2 bg-burgundy text-ivory text-[10px] font-semibold w-5 h-5 rounded-full flex items-center justify-center">
              {count}
            </span>
          )}
        </Link>
      </div>

      {open && (
        <>
          <div className="fixed inset-0 top-20 bg-burgundy/20 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
          <nav className="absolute left-0 right-0 border-t border-gold/25 bg-cream shadow-warm">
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
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
