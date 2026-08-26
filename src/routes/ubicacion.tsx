import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Clock, Phone, Mail, MessageCircle, ExternalLink } from "lucide-react";
import { Ornament } from "@/components/site/Ornament";
import { BackHome } from "@/components/site/BackHome";
import { WHATSAPP_DISPLAY, defaultMessage, whatsappUrl } from "@/lib/whatsapp";

const ADDRESS_QUERY = "Carrera+20A+%2350-66,+Barrio+Alamos+Norte,+Neiva,+Huila,+Colombia";

const schedule = [
  { day: "Lunes a viernes", hours: "8:00 a. m. – 7:00 p. m." },
  { day: "Sábados", hours: "8:00 a. m. – 6:00 p. m." },
  { day: "Domingos y festivos", hours: "Cerrado" },
];

export const Route = createFileRoute("/ubicacion")({
  head: () => ({
    meta: [
      { title: "Ubicación y horarios · Artículos Religiosos Getsemaní" },
      {
        name: "description",
        content:
          "Visita nuestra tienda en Carrera 20A #50-66, Barrio Álamos Norte, Neiva (Huila). Mapa, horarios de atención y contacto directo por WhatsApp.",
      },
      { property: "og:title", content: "Ubicación y horarios · Artículos Religiosos Getsemaní" },
      {
        property: "og:description",
        content: "Mapa, dirección y horario de atención de nuestra tienda de artículos religiosos en Neiva (Huila).",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Ubicacion,
});

function Ubicacion() {
  return (
    <div className="bg-parchment">
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-gold tracking-[0.3em] text-xs uppercase mb-3">Visítanos</p>
          <h1 className="font-serif text-4xl md:text-5xl text-burgundy">Nuestra Ubicación</h1>
          <div className="mt-6"><Ornament /></div>
        </div>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-10 items-start">
          <div className="rounded-2xl overflow-hidden border border-gold/40 shadow-warm">
            <iframe
              title="Mapa de Artículos Religiosos Getsemaní en Neiva"
              src={`https://www.google.com/maps?q=${ADDRESS_QUERY}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[420px] lg:h-[540px] border-0"
            />
          </div>

          <div className="space-y-8">
            <div className="bg-cream border border-border rounded-2xl p-8 shadow-card-warm">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 rounded-full bg-burgundy flex items-center justify-center shadow-warm">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-gold tracking-[0.3em] text-[10px] uppercase mb-1">Dirección</p>
                  <h2 className="font-serif text-xl text-burgundy leading-tight">Carrera 20A #50-66</h2>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    Barrio Álamos Norte · Neiva, Huila (Colombia)
                  </p>
                </div>
              </div>
              <a
                href={`https://www.google.com/maps?q=${ADDRESS_QUERY}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 text-sm text-ivory hover:bg-gradient-gold hover:text-burgundy transition"
              >
                <ExternalLink className="w-4 h-4" /> Abrir en Google Maps
              </a>
            </div>

            <div className="bg-cream border border-border rounded-2xl p-8 shadow-card-warm">
              <div className="flex items-center gap-3 mb-5">
                <Clock className="w-5 h-5 text-gold" />
                <h2 className="font-serif text-xl text-burgundy">Horario de atención</h2>
              </div>
              <dl className="space-y-3 text-sm">
                {schedule.map((s) => (
                  <div key={s.day} className="flex justify-between gap-4 border-b border-gold/15 pb-2 last:border-0">
                    <dt className="text-burgundy/80">{s.day}</dt>
                    <dd className="text-burgundy font-medium text-right">{s.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-gradient-warm border border-gold/40 rounded-2xl p-8 shadow-warm">
              <h2 className="font-serif text-xl text-burgundy">Contáctanos</h2>
              <div className="mt-4 space-y-2 text-sm text-burgundy/85">
                <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-gold" /> {WHATSAPP_DISPLAY}</p>
                <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-gold" /> getsemani.neiva@gmail.com</p>
              </div>
              <a
                href={whatsappUrl(defaultMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-medium text-burgundy shadow-warm hover:scale-[1.02] transition-transform"
              >
                <MessageCircle className="w-4 h-4" /> Escribir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
      <BackHome />
    </div>
  );
}
