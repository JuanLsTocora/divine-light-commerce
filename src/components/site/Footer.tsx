import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, Sparkles, Leaf, Church, MessageCircle } from "lucide-react";
import { useState } from "react";

const values = [
  { icon: Sparkles, title: "Calidad artesanal", text: "Cada pieza se selecciona por su hechura y su capacidad de inspirar la oración." },
  { icon: Leaf, title: "Materiales naturales", text: "Priorizamos maderas noblesa, cera de abeja y linos orgánicos en nuestros productos." },
  { icon: Church, title: "Herencia reverente", text: "Unimos la devoción tradicional con una vida moderna y serena." },
];

export function Footer() {
  const [msg, setMsg] = useState("");
  const phone = "34900123456";

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = msg.trim() || "Hola, me gustaría más información sobre Artículos Religiosos Getsemaní.";
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setMsg("");
  };

  return (
    <footer>
      <section className="bg-parchment py-16">
        <div className="mx-auto max-w-7xl px-6 grid gap-10 md:grid-cols-3 text-center">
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

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-6xl px-6 grid gap-10 md:grid-cols-2 items-center">
          <div className="rounded-2xl overflow-hidden border border-gold/40 shadow-warm">
            <iframe
              title="Ubicación de Artículos Religiosos Getsemaní"
              src="https://www.google.com/maps?q=Carrera+20A+%2350-66,+Barrio+Alamos+Norte,+Neiva,+Huila,+Colombia&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-72 border-0"
            />
          </div>

          <div>
            <h2 className="font-serif text-2xl text-burgundy">Escríbenos por WhatsApp</h2>
            <p className="mt-3 text-sm text-burgundy/70 leading-relaxed">
              Cuéntanos qué buscas y te atenderemos directamente en el chat de la tienda.
            </p>
            <form onSubmit={send} className="mt-6 flex flex-col sm:flex-row gap-3">
              <input
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Escribe tu mensaje…"
                aria-label="Mensaje para WhatsApp"
                className="flex-1 rounded-md bg-ivory border border-gold/30 px-4 py-3 text-sm text-burgundy placeholder:text-burgundy/40 outline-none focus:border-gold"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-burgundy px-6 py-3 text-sm text-ivory hover:bg-gradient-gold hover:text-burgundy transition"
              >
                <MessageCircle className="w-4 h-4" /> Enviar
              </button>
            </form>
            <div className="mt-6 space-y-2 text-sm text-burgundy/80">
              <p className="flex items-start gap-2"><MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" /> Carrera 20A #50-66, Barrio Álamos Norte, Neiva (Huila)</p>
              <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-gold" /> +57 315 733 5368</p>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-gradient-burgundy text-ivory">
        <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-serif text-2xl text-gold">Artículos Religiosos Getsemaní</div>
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
            © {new Date().getFullYear()} Artículos Religiosos Getsemaní · Todos los derechos reservados
          </p>
        </div>
      </div>
    </footer>
  );
}
