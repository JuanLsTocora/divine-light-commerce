import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-burgundy text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="font-serif text-2xl text-gold">Luz Divina</div>
          <p className="mt-1 text-xs text-ivory/70">Fe, devoción y tradición desde 1962</p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ivory/85">
          <Link to="/" className="hover:text-gold">Inicio</Link>
          <Link to="/catalogo" className="hover:text-gold">Catálogo</Link>
          <Link to="/nosotros" className="hover:text-gold">Nosotros</Link>
          <Link to="/contacto" className="hover:text-gold">Contacto</Link>
          <Link to="/carrito" className="hover:text-gold">Mi pedido</Link>
        </nav>

        <div className="flex flex-col gap-2 text-xs text-ivory/75">
          <span className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-gold" /> hola@luzdivina.com</span>
          <span className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-gold" /> +34 900 123 456</span>
        </div>

        <div className="flex gap-2">
          <a href="#" aria-label="Facebook" className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-burgundy transition"><Facebook className="w-3.5 h-3.5" /></a>
          <a href="#" aria-label="Instagram" className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-burgundy transition"><Instagram className="w-3.5 h-3.5" /></a>
          <a href="#" aria-label="Youtube" className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-burgundy transition"><Youtube className="w-3.5 h-3.5" /></a>
        </div>
      </div>

      <div className="border-t border-gold/20">
        <p className="mx-auto max-w-7xl px-6 py-4 text-[11px] text-ivory/55">
          © {new Date().getFullYear()} Luz Divina · Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}
