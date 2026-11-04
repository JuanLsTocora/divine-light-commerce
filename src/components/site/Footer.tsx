import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Mail, Phone, Sparkles, Leaf, Church } from "lucide-react";

const values = [
  { icon: Sparkles, title: "Calidad artesanal", text: "Cada pieza se selecciona por su hechura y su capacidad de inspirar la oración." },
  { icon: Leaf, title: "Materiales naturales", text: "Priorizamos maderas nobles, cera de abeja y linos orgánicos en nuestros productos." },
  { icon: Church, title: "Herencia reverente", text: "Unimos la devoción tradicional con una vida moderna y serena." },
];

export function Footer() {
  return (
    <footer>
      <section className="bg-parchment py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 grid gap-10 md:grid-cols-3 text-center">
          {values.map((v) => (
            <div key={v.title} className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-gold/15 flex items-center justify-center">
                <v.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="mt-5 font-serif text-lg text-burgundy">{v.title}</h3>
              <p className="mt-2 max-w-xs text-sm text-burgundy/70 leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="bg-gradient-burgundy text-ivory">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 py-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-serif text-2xl text-gold">Artículos Religiosos Getsemaní</div>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ivory/85">
            <Link to="/" className="hover:text-gold">Inicio</Link>
            <Link to="/catalogo" className="hover:text-gold">Catálogo</Link>
            <a href="/#sobre-nosotros" className="hover:text-gold">Sobre Nosotros</a>
            <Link to="/contacto" className="hover:text-gold">Contacto</Link>
            <Link to="/carrito" className="hover:text-gold">Mi pedido</Link>
            <Link to="/terminos" className="hover:text-gold">Términos y Datos</Link>
          </nav>

          <div className="flex flex-col gap-2 text-xs text-ivory/75">
            <span className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-gold" /> getsemani.neiva@gmail.com</span>
            <span className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-gold" /> +57 315 733 5368</span>
          </div>

          <div className="flex gap-2">
            <a href="#" aria-label="Facebook" className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-burgundy transition"><Facebook className="w-3.5 h-3.5" /></a>
            <a href="#" aria-label="Instagram" className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-burgundy transition"><Instagram className="w-3.5 h-3.5" /></a>
            <a href="#" aria-label="Youtube" className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-burgundy transition"><Youtube className="w-3.5 h-3.5" /></a>
          </div>
        </div>

        <div className="border-t border-gold/20">
          <div className="mx-auto max-w-7xl px-3 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
              <p className="text-[11px] text-ivory/55">
                © {new Date().getFullYear()} Artículos Religiosos Getsemaní • Todos los derechos reservados
              </p>
              <div className="flex items-center gap-2 text-[11px] text-ivory/70">
                <span>•</span>
                <Link to="/terminos" className="hover:text-gold transition-colors underline decoration-gold/40">
                  Términos y Privacidad (Ley 1581)
                </Link>
              </div>
            </div>
            <Link to="/admin" className="text-[11px] text-ivory/45 hover:text-gold transition-colors">
              Administrador
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
