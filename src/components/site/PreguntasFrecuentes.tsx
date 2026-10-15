import { useState, useEffect } from "react";
import { ChevronDown, HelpCircle, Truck, CreditCard, Store, Sparkles, MessageCircle } from "lucide-react";
import { Ornament } from "./Ornament";
import { openWhatsApp } from "@/lib/whatsapp";
import { API_URL } from "@/config";

interface FAQItem {
  id: string | number;
  pregunta: string;
  respuesta: string;
  orden?: number;
}

const DEFAULT_FAQS: FAQItem[] = [
  {
    id: 1,
    pregunta: "¿Cómo funcionan las entregas y domicilios en Neiva?",
    respuesta: "Realizamos entregas directas a domicilio en todo el perímetro urbano de Neiva. Si confirmas tu pedido temprano, generalmente lo recibes el mismo día o al día siguiente en la comodidad de tu hogar. También coordinamos envíos a otros municipios del Huila y todo el país a través de empresas transportadoras de confianza.",
  },
  {
    id: 2,
    pregunta: "¿Cuáles son los métodos de pago aceptados?",
    respuesta: "Aceptamos pagos fáciles y seguros mediante transferencias Nequi, Daviplata y cuenta Bancolombia (al finalizar tu pedido te mostramos los códigos QR y números de cuenta con la opción de subir tu comprobante). Para entregas dentro de Neiva, también puedes solicitar el servicio de pago contra entrega.",
  },
  {
    id: 3,
    pregunta: "¿Puedo retirar mi pedido personalmente en la tienda física?",
    respuesta: "¡Por supuesto! Estaremos felices de recibirte en nuestra sede física ubicada en la Carrera 20A #50-66, Barrio Álamos Norte en Neiva. Puedes seleccionar la opción de retiro en tienda con costo $0 y pasar en nuestros horarios habituales de atención.",
  },
  {
    id: 4,
    pregunta: "¿Los artículos religiosos vienen bendecidos?",
    respuesta: "De acuerdo con la devoción y tradición de la Iglesia Católica, los objetos religiosos se adquieren y se llevan a bendecir con un sacerdote o ministro eclesiástico. En Getsemaní custodiamos, manipulamos y empacamos cada imagen y pieza con la más alta dignidad, reverencia y respeto sagrado.",
  },
  {
    id: 5,
    pregunta: "¿Manejan precios especiales para parroquias, colegios y novenas?",
    respuesta: "Sí. Ofrecemos precios preferenciales y atención personalizada para parroquias, colegios, grupos de oración o eventos de fe (primeras comuniones, confirmaciones, novenarios). Puedes escribirnos directamente a nuestro WhatsApp y con gusto prepararemos tu cotización.",
  },
];

export function PreguntasFrecuentes() {
  const [faqs, setFaqs] = useState<FAQItem[]>(DEFAULT_FAQS);
  const [openId, setOpenId] = useState<string | number | null>(1);

  useEffect(() => {
    fetch(`${API_URL}?action=faqs`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success" && Array.isArray(data.data) && data.data.length > 0) {
          setFaqs(data.data);
          setOpenId(data.data[0].id);
        }
      })
      .catch(() => {
        // En caso de fallo de red, se conservan los DEFAULT_FAQS
      });
  }, []);

  const toggle = (id: string | number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-20 bg-cream/70 border-t border-gold/25 relative overflow-hidden">
      {/* Luz tenue de fondo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-4xl px-6 relative z-10">
        <div className="text-center mb-14">
          <p className="text-gold tracking-[0.35em] text-xs uppercase mb-2">Preguntas Frecuentes</p>
          <h2 className="font-serif text-3xl md:text-4xl text-burgundy">Dudas Comunes de Nuestros Devotos</h2>
          <p className="mt-3 text-sm text-burgundy/75 max-w-xl mx-auto leading-relaxed">
            Todo lo que necesitas saber sobre entregas en Neiva, formas de pago y cuidado de tus artículos religiosos.
          </p>
          <div className="mt-4 flex justify-center">
            <Ornament />
          </div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-ivory rounded-2xl border border-gold/30 shadow-card-warm overflow-hidden transition-all duration-300 hover:border-gold/60"
              >
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen ? "bg-gradient-gold text-burgundy shadow-xs" : "bg-cream text-gold group-hover:bg-gold/20"
                      }`}
                    >
                      <HelpCircle className="w-5 h-5" />
                    </div>
                    <span className="font-serif text-base sm:text-lg text-burgundy font-medium group-hover:text-gold transition-colors">
                      {faq.pregunta}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gold shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 pt-1 text-sm text-burgundy/80 leading-relaxed border-t border-gold/15 bg-cream/30">
                    <p className="pl-13 sm:pl-13 whitespace-pre-line">{faq.respuesta}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Call to action de ayuda por WhatsApp */}
        <div className="mt-10 p-6 rounded-2xl bg-ivory border border-gold/40 shadow-card-warm text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="font-serif text-lg text-burgundy font-medium">¿Tienes otra consulta o pedido especial?</h4>
            <p className="text-xs text-burgundy/70 mt-1">
              Atendemos tus intenciones y preguntas de lunes a sábado con total calidez.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openWhatsApp("¡Hola Getsemaní! Tengo una pregunta sobre sus artículos religiosos y servicios.")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cream border border-gold/40 text-burgundy hover:bg-gradient-gold transition font-medium text-xs sm:text-sm shadow-xs shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            Escribir a un asesor
          </button>
        </div>
      </div>
    </section>
  );
}
