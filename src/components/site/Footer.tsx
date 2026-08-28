import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, Sparkles, Leaf, Church, MessageCircle, Clock, ExternalLink } from "lucide-react";
import { useState } from "react";
import { defaultMessage, openWhatsApp } from "@/lib/whatsapp";

const ADDRESS_QUERY = "Carrera+20A+%2350-66,+Barrio+Alamos+Norte,+Neiva,+Huila,+Colombia";

const schedule = [
  { day: "Lunes a viernes", hours: "8:00 a. m. – 7:00 p. m." },
  { day: "Sábados", hours: "8:00 a. m. – 6:00 p. m." },
  { day: "Domingos y festivos", hours: "Cerrado" },
];

const values = [
  { icon: Sparkles, title: "Calidad artesanal", text: "Cada pieza se selecciona por su hechura y su capacidad de inspirar la oración." },
  { icon: Leaf, title: "Materiales naturales", text: "Priorizamos maderas noblesa, cera de abeja y linos orgánicos en nuestros productos." },
  { icon: Church, title: "Herencia reverente", text: "Unimos la devoción tradicional con una vida moderna y serena." },
];


export function Footer() {
  const [msg, setMsg] = useState("");

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp(msg.trim() || defaultMessage());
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
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-10">
            <p className="text-gold tracking-[0.3em] text-xs uppercase mb-2">Visítanos</p>
            <h2 className="font-serif text-3xl text-burgundy">Nuestra Ubicación</h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] items-start">
            <div className="rounded-2xl overflow-hidden border border-gold/40 shadow-warm">
              <iframe
                title="Mapa de Artículos Religiosos Getsemaní en Neiva"
                src={`https://www.google.com/maps?q=${ADDRESS_QUERY}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[360px] border-0"
              />
            </div>

            <div className="space-y-6">
              <div className="bg-ivory border border-border rounded-2xl p-6 shadow-card-warm">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-11 h-11 rounded-full bg-burgundy flex items-center justify-center shadow-warm">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-gold tracking-[0.3em] text-[10px] uppercase mb-1">Dirección</p>
                    <h3 className="font-serif text-lg text-burgundy leading-tight">Carrera 20A #50-66</h3>
                    <p className="text-sm text-burgundy/70 mt-1">Barrio Álamos Norte · Neiva, Huila</p>
                  </div>
                </div>
                <a
                  href={`https://www.google.com/maps?q=${ADDRESS_QUERY}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-burgundy px-5 py-2.5 text-sm text-ivory hover:bg-gradient-gold hover:text-burgundy transition"
                >
                  <ExternalLink className="w-4 h-4" /> Abrir en Google Maps
                </a>
              </div>

              <div className="bg-ivory border border-border rounded-2xl p-6 shadow-card-warm">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-gold" />
                  <h3 className="font-serif text-lg text-burgundy">Horario de atención</h3>
                </div>
                <dl className="space-y-2 text-sm">
                  {schedule.map((s) => (
                    <div key={s.day} className="flex justify-between gap-4 border-b border-gold/15 pb-2 last:border-0">
                      <dt className="text-burgundy/80">{s.day}</dt>
                      <dd className="text-burgundy font-medium text-right">{s.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="bg-ivory border border-border rounded-2xl p-6 shadow-card-warm">
                <h3 className="font-serif text-lg text-burgundy">Escríbenos por WhatsApp</h3>
                <form onSubmit={send} className="mt-4 flex flex-col sm:flex-row gap-3">
                  <input
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    placeholder="Escribe tu mensaje…"
                    aria-label="Mensaje para WhatsApp"
                    className="flex-1 rounded-md bg-cream border border-gold/30 px-4 py-3 text-sm text-burgundy placeholder:text-burgundy/40 outline-none focus:border-gold"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-burgundy px-6 py-3 text-sm text-ivory hover:bg-gradient-gold hover:text-burgundy transition"
                  >
                    <MessageCircle className="w-4 h-4" /> Enviar
                  </button>
                </form>
                <p className="mt-4 flex items-center gap-2 text-sm text-burgundy/80">
                  <Phone className="w-4 h-4 text-gold" /> +57 315 733 5368
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      <div className="bg-gradient-burgundy text-ivory">
        <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-serif text-2xl text-gold">Artículos Religiosos Getsemaní</div>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ivory/85">
            <Link to="/" className="hover:text-gold">Inicio</Link>
            <Link to="/catalogo" className="hover:text-gold">Catálogo</Link>
            
            <Link to="/ubicacion" className="hover:text-gold">Ubicación</Link>
            <Link to="/contacto" className="hover:text-gold">Contacto</Link>
            <Link to="/carrito" className="hover:text-gold">Mi pedido</Link>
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
          <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between gap-4">
            <p className="text-[11px] text-ivory/55">
              © {new Date().getFullYear()} Artículos Religiosos Getsemaní · Todos los derechos reservados
            </p>
            <Link to="/admin" className="text-[11px] text-ivory/45 hover:text-gold transition-colors">
              Administrador
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
