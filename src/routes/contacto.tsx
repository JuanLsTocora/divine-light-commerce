import { API_URL } from "@/config";
import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, ExternalLink, Send, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { Ornament } from "@/components/site/Ornament";
import { BackHome } from "@/components/site/BackHome";
import { toast } from "sonner";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto, Horarios y Ubicación · Artículos Religiosos Getsemaní" },
      { name: "description", content: "Visítanos en Carrera 20A #50-66, Neiva. Horarios de atención, mapa interactivo y formulario de contacto directo." },
      { property: "og:title", content: "Contacto, Horarios y Ubicación · Artículos Religiosos Getsemaní" },
      { property: "og:description", content: "Visítanos en Carrera 20A #50-66, Neiva. Horarios de atención, mapa interactivo y formulario de contacto directo." },
    ],
  }),
  component: Contacto,
});

interface ContactoConfig {
  nombre_tienda: string;
  direccion: string;
  barrio_ciudad: string;
  telefono: string;
  whatsapp: string;
  correo_tienda: string;
  mapa_query: string;
  horario_semana: string;
  horario_sabado: string;
  horario_domingo: string;
}

const DEFAULT_CONFIG: ContactoConfig = {
  nombre_tienda: "Artículos Religiosos Getsemaní",
  direccion: "Carrera 20A #50-66",
  barrio_ciudad: "Barrio Álamos Norte · Neiva, Huila",
  telefono: "+57 315 733 5368",
  whatsapp: "573157335368",
  correo_tienda: "getsemani.neiva@gmail.com",
  mapa_query: "Carrera+20A+%2350-66,+Barrio+Alamos+Norte,+Neiva,+Huila,+Colombia",
  horario_semana: "8:00 a. m. – 7:00 p. m.",
  horario_sabado: "8:00 a. m. – 6:00 p. m.",
  horario_domingo: "Cerrado",
};

function Contacto() {
  const [config, setConfig] = useState<ContactoConfig>(DEFAULT_CONFIG);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Form inputs
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [asunto, setAsunto] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    fetch(`${API_URL}?action=contacto`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success" && data.data) {
          setConfig((prev) => ({ ...prev, ...data.data }));
        }
      })
      .catch(() => {
        // Fallback al default local silenciosamente
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!nombre.trim() || !correo.trim() || !mensaje.trim()) {
      toast.error("Por favor completa los campos obligatorios (nombre, correo y mensaje).");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_URL}?action=contacto_enviar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombre.trim(),
          correo: correo.trim(),
          telefono: telefono.trim(),
          asunto: asunto.trim() || "Consulta desde la tienda web",
          mensaje: mensaje.trim(),
        }),
      });

      const data = await res.json();
      if (data.status === "success") {
        setSubmitted(true);
        toast.success("¡Mensaje enviado con éxito!", {
          description: "Hemos recibido tu consulta y te responderemos lo más pronto posible.",
        });
        setNombre("");
        setCorreo("");
        setTelefono("");
        setAsunto("");
        setMensaje("");
      } else {
        throw new Error(data.mensaje || "Error al enviar el mensaje.");
      }
    } catch (err: any) {
      toast.error("No se pudo enviar el mensaje", {
        description: err.message || "Por favor intenta de nuevo o escríbenos a nuestro WhatsApp.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappHref = `https://wa.me/${config.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hola Artículos Religiosos Getsemaní, quisiera hacer una consulta:")}`;
  const mapsHref = `https://www.google.com/maps?q=${encodeURIComponent(config.mapa_query)}`;

  return (
    <div className="bg-parchment">
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-gold tracking-[0.3em] text-xs uppercase mb-3">Estamos cerca de ti</p>
          <h1 className="font-serif text-4xl md:text-5xl text-burgundy">Contacto, Horarios y Ubicación</h1>
          <div className="mt-6"><Ornament /></div>
        </div>

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
          {/* COLUMNA IZQUIERDA: Mapa, Horarios y Canales */}
          <div className="space-y-6">
            {/* Mapa interactivo */}
            <div className="rounded-2xl overflow-hidden border border-gold/40 shadow-warm">
              <iframe
                title="Ubicación de Artículos Religiosos Getsemaní en Neiva"
                src={`https://www.google.com/maps?q=${encodeURIComponent(config.mapa_query)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-80 border-0"
              />
            </div>

            {/* Tarjeta de Dirección física */}
            <div className="bg-ivory border border-border rounded-2xl p-6 shadow-card-warm">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 rounded-full bg-burgundy flex items-center justify-center shadow-warm">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div className="flex-1">
                  <p className="text-gold tracking-[0.3em] text-[10px] uppercase mb-1">Nuestra Tienda</p>
                  <h2 className="font-serif text-xl text-burgundy leading-tight">{config.direccion}</h2>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{config.barrio_ciudad}</p>
                </div>
              </div>
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-burgundy px-5 py-2.5 text-xs md:text-sm text-ivory hover:bg-gradient-gold hover:text-burgundy transition shadow-sm"
              >
                <ExternalLink className="w-4 h-4" /> Abrir en Google Maps
              </a>
            </div>

            {/* Tarjeta de Horarios de Atención */}
            <div className="bg-ivory border border-border rounded-2xl p-6 shadow-card-warm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-burgundy/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-burgundy" />
                </div>
                <div>
                  <p className="text-gold tracking-[0.3em] text-[10px] uppercase">Visítanos</p>
                  <h3 className="font-serif text-lg text-burgundy leading-tight">Horario de Atención</h3>
                </div>
              </div>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-4 border-b border-gold/15 pb-2">
                  <dt className="text-burgundy/80 font-medium">Lunes a viernes</dt>
                  <dd className="text-burgundy font-semibold text-right">{config.horario_semana}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-gold/15 pb-2">
                  <dt className="text-burgundy/80 font-medium">Sábados</dt>
                  <dd className="text-burgundy font-semibold text-right">{config.horario_sabado}</dd>
                </div>
                <div className="flex justify-between gap-4 pt-1">
                  <dt className="text-burgundy/80 font-medium">Domingos y festivos</dt>
                  <dd className="text-burgundy/70 font-semibold text-right">{config.horario_domingo}</dd>
                </div>
              </dl>
            </div>

            {/* Canales directos */}
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-cream border border-gold/30 hover:border-gold rounded-xl p-4 flex items-center gap-3 transition hover:shadow-warm group"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-600 text-ivory flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">WhatsApp Directo</p>
                  <p className="text-sm font-semibold text-burgundy group-hover:text-emerald-700 transition-colors">{config.telefono}</p>
                </div>
              </a>

              <a
                href={`mailto:${config.correo_tienda}`}
                className="bg-cream border border-gold/30 hover:border-gold rounded-xl p-4 flex items-center gap-3 transition hover:shadow-warm group"
              >
                <div className="w-10 h-10 rounded-full bg-burgundy text-gold flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-left truncate">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Correo Electrónico</p>
                  <p className="text-sm font-semibold text-burgundy truncate">{config.correo_tienda}</p>
                </div>
              </a>
            </div>
          </div>

          {/* COLUMNA DERECHA: Formulario de Contacto interactivo */}
          <div className="bg-cream border border-border rounded-2xl p-8 md:p-10 shadow-card-warm">
            <h2 className="font-serif text-2xl md:text-3xl text-burgundy mb-2">Envíanos un mensaje</h2>
            <p className="text-sm text-burgundy/70 mb-6">
              ¿Deseas cotizar algún artículo, novena o imagen religiosa? Escríbenos y con gusto te atenderemos.
            </p>

            {submitted && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <strong className="block font-medium">¡Gracias por contactarnos!</strong>
                  Tu mensaje ha sido enviado correctamente y nos pondremos en contacto contigo en breve.
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs tracking-[0.2em] uppercase text-burgundy/70 font-medium">Nombre completo *</span>
                  <input
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="mt-2 w-full rounded-lg bg-ivory border border-border px-4 py-3 text-sm text-burgundy focus:outline-none focus:border-gold transition shadow-xs"
                    placeholder="Tu nombre"
                  />
                </label>
                <label className="block">
                  <span className="text-xs tracking-[0.2em] uppercase text-burgundy/70 font-medium">Correo electrónico *</span>
                  <input
                    type="email"
                    required
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    className="mt-2 w-full rounded-lg bg-ivory border border-border px-4 py-3 text-sm text-burgundy focus:outline-none focus:border-gold transition shadow-xs"
                    placeholder="tucorreo@ejemplo.com"
                  />
                </label>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs tracking-[0.2em] uppercase text-burgundy/70 font-medium">Teléfono / WhatsApp</span>
                  <input
                    type="tel"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    className="mt-2 w-full rounded-lg bg-ivory border border-border px-4 py-3 text-sm text-burgundy focus:outline-none focus:border-gold transition shadow-xs"
                    placeholder="+57 300 000 0000"
                  />
                </label>
                <label className="block">
                  <span className="text-xs tracking-[0.2em] uppercase text-burgundy/70 font-medium">Asunto</span>
                  <input
                    type="text"
                    value={asunto}
                    onChange={(e) => setAsunto(e.target.value)}
                    className="mt-2 w-full rounded-lg bg-ivory border border-border px-4 py-3 text-sm text-burgundy focus:outline-none focus:border-gold transition shadow-xs"
                    placeholder="¿En qué podemos orientarte?"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-xs tracking-[0.2em] uppercase text-burgundy/70 font-medium">Mensaje *</span>
                <textarea
                  rows={5}
                  required
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  className="mt-2 w-full rounded-lg bg-ivory border border-border px-4 py-3 text-sm text-burgundy focus:outline-none focus:border-gold transition resize-none shadow-xs"
                  placeholder="Escribe aquí tu consulta o los detalles de los productos que buscas..."
                />
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-3.5 rounded-full bg-gradient-gold text-burgundy font-medium tracking-wide hover:scale-[1.01] transition-all shadow-warm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Enviando mensaje...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Enviar mensaje
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      <BackHome />
    </div>
  );
}
