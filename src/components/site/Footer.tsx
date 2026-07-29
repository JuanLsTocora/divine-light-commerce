import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Ornament } from "./Ornament";

export function Footer() {
  return (
    <footer className="bg-gradient-burgundy text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-serif text-3xl text-gold">Luz Divina</div>
          <p className="mt-3 text-ivory/80 max-w-md leading-relaxed">
            Acompañamos tu vida de fe con artículos religiosos cuidadosamente seleccionados,
            elaborados con respeto, tradición y devoción.
          </p>

          <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex max-w-md">
            <input
              type="email"
              placeholder="Recibe oraciones y novedades"
              className="flex-1 h-12 px-4 rounded-l-full bg-ivory/10 border border-gold/40 text-ivory placeholder:text-ivory/50 focus:outline-none focus:border-gold"
            />
            <button className="h-12 px-6 rounded-r-full bg-gradient-gold text-burgundy font-medium hover:opacity-90 transition">
              Suscribirme
            </button>
          </form>
        </div>

        <div>
          <h4 className="text-gold tracking-widest text-xs uppercase mb-4">Tienda</h4>
          <ul className="space-y-2 text-ivory/80 text-sm">
            <li><Link to="/catalogo" className="hover:text-gold">Catálogo completo</Link></li>
            <li><Link to="/nosotros" className="hover:text-gold">Nuestra historia</Link></li>
            <li><Link to="/contacto" className="hover:text-gold">Contacto y ubicación</Link></li>
            <li><Link to="/carrito" className="hover:text-gold">Mi pedido</Link></li>

          </ul>
        </div>

        <div>
          <h4 className="text-gold tracking-widest text-xs uppercase mb-4">Contacto</h4>
          <ul className="space-y-3 text-sm text-ivory/80">
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-gold" /> hola@luzdivina.com</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-gold" /> +34 900 123 456</li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gold" /> Calle de la Fe, 12 · Madrid</li>
          </ul>
          <div className="flex gap-3 mt-5">
            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-burgundy transition"><Facebook className="w-4 h-4" /></a>
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-burgundy transition"><Instagram className="w-4 h-4" /></a>
            <a href="#" aria-label="Youtube" className="w-9 h-9 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-burgundy transition"><Youtube className="w-4 h-4" /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-gold/20">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-ivory/60">
          <p>© {new Date().getFullYear()} Luz Divina · Todos los derechos reservados</p>
          <div className="flex items-center gap-3">
            <span className="px-2 py-1 rounded bg-ivory/10 border border-gold/30">VISA</span>
            <span className="px-2 py-1 rounded bg-ivory/10 border border-gold/30">MASTERCARD</span>
            <span className="px-2 py-1 rounded bg-ivory/10 border border-gold/30">PAYPAL</span>
            <span className="px-2 py-1 rounded bg-ivory/10 border border-gold/30">BIZUM</span>
          </div>
        </div>
        <div className="pb-6"><Ornament /></div>
      </div>
    </footer>
  );
}
