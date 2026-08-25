import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import { Ornament } from "@/components/site/Ornament";
import { BackHome } from "@/components/site/BackHome";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto y Ubicación · Artículos Religiosos Getsemaní" },
      { name: "description", content: "Visítanos en Calle de la Fe 12, Madrid. Escríbenos o llámanos y te acompañamos en tu elección." },
      { property: "og:title", content: "Contacto y Ubicación · Artículos Religiosos Getsemaní" },
      { property: "og:description", content: "Visítanos en Calle de la Fe 12, Madrid. Escríbenos o llámanos y te acompañamos en tu elección." },
    ],
  }),
  component: Contacto,
});

function Contacto() {
  return (
    <div className="bg-parchment">
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-gold tracking-[0.3em] text-xs uppercase mb-3">Estamos cerca</p>
          <h1 className="font-serif text-4xl md:text-5xl text-burgundy">Contacto y Ubicación</h1>
          <div className="mt-6"><Ornament /></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden border border-gold/40 shadow-warm">
              <iframe
                title="Ubicación de Artículos Religiosos Getsemaní"
                src="https://www.google.com/maps?q=Calle+de+la+Fe+12,+Madrid,+Espa%C3%B1a&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-80 border-0"
              />
            </div>

            {[
              { icon: MapPin, label: "Tienda", title: "Calle de la Fe, 12 · Madrid", text: "Junto a la parroquia de San Ildefonso." },
              { icon: Phone, label: "Teléfono", title: "+34 910 234 567", text: "Lunes a sábado · 10:00 – 20:00" },
              { icon: Mail, label: "Correo", title: "hola@luzdivina.es", text: "Respondemos en menos de 24 horas." },
            ].map((t) => (
              <div key={t.title} className="flex items-start gap-5">
                <div className="shrink-0 w-14 h-14 rounded-full bg-burgundy flex items-center justify-center shadow-warm">
                  <t.icon className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="text-gold tracking-[0.3em] text-[10px] uppercase mb-1">{t.label}</p>
                  <h2 className="font-serif text-xl text-burgundy leading-tight">{t.title}</h2>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{t.text}</p>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="bg-cream border border-border rounded-2xl p-8 md:p-10 shadow-card-warm"
          >
            <h2 className="font-serif text-2xl text-burgundy mb-6">Envíanos un mensaje</h2>
            <div className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="text-xs tracking-[0.2em] uppercase text-burgundy/70">Nombre</span>
                  <input
                    type="text"
                    required
                    className="mt-2 w-full rounded-md bg-ivory border border-border px-4 py-3 text-burgundy focus:outline-none focus:border-gold transition"
                    placeholder="Tu nombre"
                  />
                </label>
                <label className="block">
                  <span className="text-xs tracking-[0.2em] uppercase text-burgundy/70">Correo</span>
                  <input
                    type="email"
                    required
                    className="mt-2 w-full rounded-md bg-ivory border border-border px-4 py-3 text-burgundy focus:outline-none focus:border-gold transition"
                    placeholder="tucorreo@ejemplo.com"
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-xs tracking-[0.2em] uppercase text-burgundy/70">Asunto</span>
                <input
                  type="text"
                  className="mt-2 w-full rounded-md bg-ivory border border-border px-4 py-3 text-burgundy focus:outline-none focus:border-gold transition"
                  placeholder="¿En qué podemos ayudarte?"
                />
              </label>
              <label className="block">
                <span className="text-xs tracking-[0.2em] uppercase text-burgundy/70">Mensaje</span>
                <textarea
                  rows={6}
                  required
                  className="mt-2 w-full rounded-md bg-ivory border border-border px-4 py-3 text-burgundy focus:outline-none focus:border-gold transition resize-none"
                  placeholder="Escribe aquí tu mensaje…"
                />
              </label>
              <button
                type="submit"
                className="w-full px-8 py-4 rounded-full bg-gradient-gold text-burgundy font-medium tracking-wide hover:scale-[1.02] transition-transform shadow-warm"
              >
                Enviar mensaje
              </button>
            </div>
          </form>
        </div>
      </section>
    <BackHome />
    </div>
  );
}
