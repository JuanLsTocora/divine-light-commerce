import React, { useState, useEffect } from "react";
import { X, ShieldCheck, Scale, FileText, Lock, CheckCircle2, ExternalLink } from "lucide-react";
import { Link } from "@tanstack/react-router";

export type LegalTab = "terminos" | "datos" | "seguridad";

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: LegalTab;
  onAccept?: () => void;
  showAcceptButton?: boolean;
}

export function LegalModal({
  isOpen,
  onClose,
  initialTab = "terminos",
  onAccept,
  showAcceptButton = false,
}: LegalModalProps) {
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-background border border-gold/40 rounded-xl shadow-2xl flex flex-col overflow-hidden bg-gradient-to-b from-[#fcfaf7] to-[#f7f2e9] text-burgundy"
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
      >
        {/* Cabecera */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gold/20 bg-cream/90">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-gold/20 flex items-center justify-center text-gold">
              <Scale className="w-5 h-5 text-burgundy" />
            </div>
            <div>
              <h2 id="legal-modal-title" className="font-serif text-lg md:text-xl font-bold text-burgundy leading-tight">
                Marco Legal y Protección al Consumidor
              </h2>
              <p className="text-[11px] text-burgundy/70">
                Artículos Religiosos Getsemaní • Normativa de la República de Colombia
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar modal"
            className="w-8 h-8 rounded-full hover:bg-gold/20 flex items-center justify-center text-burgundy/70 hover:text-burgundy transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Pestañas de navegación */}
        <div className="flex border-b border-gold/20 bg-cream/50 px-4 pt-2 gap-2 overflow-x-auto text-xs md:text-sm">
          <button
            type="button"
            onClick={() => setActiveTab("terminos")}
            className={`flex items-center gap-1.5 px-3 py-2.5 font-medium border-b-2 transition whitespace-nowrap ${
              activeTab === "terminos"
                ? "border-burgundy text-burgundy bg-gold/15 rounded-t"
                : "border-transparent text-burgundy/70 hover:text-burgundy hover:bg-gold/5 rounded-t"
            }`}
          >
            <FileText className="w-4 h-4 text-gold" />
            <span>Términos y Condiciones</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("datos")}
            className={`flex items-center gap-1.5 px-3 py-2.5 font-medium border-b-2 transition whitespace-nowrap ${
              activeTab === "datos"
                ? "border-burgundy text-burgundy bg-gold/15 rounded-t"
                : "border-transparent text-burgundy/70 hover:text-burgundy hover:bg-gold/5 rounded-t"
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-gold" />
            <span>Tratamiento de Datos (Ley 1581)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("seguridad")}
            className={`flex items-center gap-1.5 px-3 py-2.5 font-medium border-b-2 transition whitespace-nowrap ${
              activeTab === "seguridad"
                ? "border-burgundy text-burgundy bg-gold/15 rounded-t"
                : "border-transparent text-burgundy/70 hover:text-burgundy hover:bg-gold/5 rounded-t"
            }`}
          >
            <Lock className="w-4 h-4 text-gold" />
            <span>Seguridad (Ley 1273)</span>
          </button>
        </div>

        {/* Contenido scrolleable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 text-xs md:text-sm leading-relaxed text-burgundy/90">
          {activeTab === "terminos" && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-lg bg-gold/10 border border-gold/30">
                <p className="font-semibold text-burgundy flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                  Condiciones Generales de Compra y Catálogo Web
                </p>
                <p className="text-[11px] text-burgundy/80 mt-1">
                  En cumplimiento del Estatuto del Consumidor (Ley 1480 de 2011 de Colombia), regulamos los pedidos solicitados a través de nuestro catálogo digital.
                </p>
              </div>

              <div>
                <h3 className="font-serif font-bold text-base text-burgundy">1. Identificación del Comercio</h3>
                <p className="mt-1 text-muted-foreground">
                  <strong>Artículos Religiosos Getsemaní</strong> es un establecimiento comercial especializado en arte sacro, imaginería, devocionales y artículos litúrgicos, ubicado en Neiva, Huila, Colombia. Nuestro canal oficial de atención al cliente es la línea de WhatsApp <strong>+57 315 733 5368</strong> y correo electrónico <strong>getsemani.neiva@gmail.com</strong>.
                </p>
              </div>

              <div>
                <h3 className="font-serif font-bold text-base text-burgundy">2. Mecánica de Pedidos y Confirmación por WhatsApp</h3>
                <p className="mt-1 text-muted-foreground">
                  Nuestra plataforma web opera como un <strong>catálogo interactivo de pedidos</strong>. Al pulsar el botón "Confirmar y pagar por WhatsApp", el sistema genera un resumen estructurado con número de orden que se transfiere directamente a nuestro canal oficial de WhatsApp, donde un asesor comercial valida y formaliza la compra de forma personalizada.
                </p>
              </div>

              <div>
                <h3 className="font-serif font-bold text-base text-burgundy">3. Disponibilidad de Stock e Inventario</h3>
                <p className="mt-1 text-muted-foreground">
                  Toda solicitud de pedido está sujeta a la disponibilidad real en bodega y vitrina física al momento de la confirmación. Dado que manejamos piezas artesanales e importadas, en caso de presentarse agotamiento de alguna referencia, se le informará de inmediato al cliente para ofrecerle alternativas equivalentes o proceder con el ajuste del pedido sin penalidad.
                </p>
              </div>

              <div>
                <h3 className="font-serif font-bold text-base text-burgundy">4. Medios de Pago Locales Aceptados</h3>
                <p className="mt-1 text-muted-foreground">
                  Para comodidad y seguridad de nuestros usuarios en Colombia, aceptamos los siguientes métodos de pago verificables:
                </p>
                <ul className="list-disc pl-5 mt-1 space-y-1 text-muted-foreground">
                  <li><strong>Nequi y Daviplata:</strong> Transferencias electrónicas al número oficial autorizado.</li>
                  <li><strong>Transferencia Bancolombia:</strong> Mediante cuenta empresarial o personal autorizada.</li>
                  <li><strong>Efectivo contra entrega:</strong> Disponible exclusivamente para domicilios en el casco urbano de Neiva.</li>
                </ul>
                <p className="text-[11px] text-burgundy/70 mt-1 italic">
                  *Getsemaní nunca solicitará claves bancarias personales, números de tarjeta de crédito ni códigos OTP a través de enlaces externos no oficiales.
                </p>
              </div>

              <div>
                <h3 className="font-serif font-bold text-base text-burgundy">5. Envíos y Tiempos de Entrega</h3>
                <p className="mt-1 text-muted-foreground">
                  Ofrecemos opciones de retiro presencial en tienda física (sin costo), domicilio local en Neiva (entrega el mismo día o 24h hábiles) y envíos a todo el territorio nacional mediante transportadoras certificadas (Interrapidísimo, Servientrega, Envía), suministrando siempre el número de guía para su rastreo.
                </p>
              </div>

              <div>
                <h3 className="font-serif font-bold text-base text-burgundy">6. Garantías y Devoluciones (Ley 1480 de 2011)</h3>
                <p className="mt-1 text-muted-foreground">
                  Nuestros productos cuentan con garantía por defectos de fabricación o daños atribuibles al embalaje durante el transporte. El cliente cuenta con un plazo de cinco (5) días hábiles posteriores a la entrega para reportar cualquier novedad con el registro fotográfico respectivo.
                </p>
              </div>
            </div>
          )}

          {activeTab === "datos" && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-lg bg-gold/10 border border-gold/30">
                <p className="font-semibold text-burgundy flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
                  Política de Tratamiento de Datos Personales (Habeas Data)
                </p>
                <p className="text-[11px] text-burgundy/80 mt-1">
                  En estricto cumplimiento de la <strong>Ley Estatutaria 1581 de 2012</strong> y el Decreto Reglamentario 1377 de 2013 de la República de Colombia.
                </p>
              </div>

              <div>
                <h3 className="font-serif font-bold text-base text-burgundy">1. Responsable del Tratamiento</h3>
                <p className="mt-1 text-muted-foreground">
                  <strong>Artículos Religiosos Getsemaní</strong> es el responsable del tratamiento, almacenamiento y salvaguarda de los datos personales suministrados por los clientes durante el proceso de compra.
                </p>
              </div>

              <div>
                <h3 className="font-serif font-bold text-base text-burgundy">2. Datos Recolectados</h3>
                <p className="mt-1 text-muted-foreground">
                  Para efectos de tramitar pedidos en línea, recolectamos exclusivamente:
                </p>
                <ul className="list-disc pl-5 mt-1 space-y-0.5 text-muted-foreground">
                  <li>Nombres y apellidos completos.</li>
                  <li>Número de teléfono de contacto y WhatsApp.</li>
                  <li>Dirección de entrega y ciudad de destino.</li>
                  <li>Correo electrónico para confirmación y notificaciones.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-serif font-bold text-base text-burgundy">3. Finalidad Exclusiva del Tratamiento</h3>
                <p className="mt-1 text-muted-foreground">
                  Los datos suministrados se emplearán <strong>única y exclusivamente</strong> para:
                </p>
                <ul className="list-disc pl-5 mt-1 space-y-1 text-muted-foreground">
                  <li>Procesar, liquidar y coordinar la logística de entrega de los artículos adquiridos.</li>
                  <li>Contactar al cliente vía WhatsApp para confirmar pedidos, pagos y guías de envío.</li>
                  <li>Emisión de facturas o comprobantes de venta requeridos por la legislación colombiana.</li>
                  <li>Atención a peticiones, quejas, reclamos y solicitudes de garantía (PQR).</li>
                </ul>
                <p className="text-[11px] text-burgundy/80 font-medium mt-1">
                  Garantizamos que en ningún caso vendemos, alquilamos ni transferimos sus datos personales a terceros con propósitos comerciales ajenos a su compra.
                </p>
              </div>

              <div>
                <h3 className="font-serif font-bold text-base text-burgundy">4. Derechos del Titular (Derechos ARCO)</h3>
                <p className="mt-1 text-muted-foreground">
                  De conformidad con el Artículo 8 de la Ley 1581 de 2012, el titular de la información tiene derecho a:
                </p>
                <ul className="list-disc pl-5 mt-1 space-y-0.5 text-muted-foreground">
                  <li><strong>Conocer, actualizar y rectificar</strong> sus datos personales en cualquier momento.</li>
                  <li><strong>Solicitar prueba</strong> de la autorización otorgada para el tratamiento.</li>
                  <li><strong>Ser informado</strong> respecto del uso dado a sus datos personales.</li>
                  <li><strong>Revocar la autorización y/o solicitar la supresión</strong> del dato cuando no medie un deber legal o contractual de conservarlo.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-serif font-bold text-base text-burgundy">5. Canales de Ejercicio de Derechos</h3>
                <p className="mt-1 text-muted-foreground">
                  Para ejercer sus derechos de Habeas Data, puede escribir a <strong>getsemani.neiva@gmail.com</strong> o mediante WhatsApp al <strong>+57 315 733 5368</strong> indicando su nombre y documento de identidad. Su solicitud será atendida conforme a los plazos legales establecidos.
                </p>
              </div>
            </div>
          )}

          {activeTab === "seguridad" && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-lg bg-gold/10 border border-gold/30">
                <p className="font-semibold text-burgundy flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-gold shrink-0" />
                  Seguridad de la Información y Protección del Sistema
                </p>
                <p className="text-[11px] text-burgundy/80 mt-1">
                  Marco de protección informática bajo la <strong>Ley 1273 de 2009 de Colombia</strong> (Delitos Informáticos y Protección de Datos).
                </p>
              </div>

              <div>
                <h3 className="font-serif font-bold text-base text-burgundy">1. Declaración de Seguridad Tecnológica</h3>
                <p className="mt-1 text-muted-foreground">
                  El Ecosistema GETSEMANÍ (Tienda Web React, API REST y Sistema Administrativo POS) implementa buenas prácticas de desarrollo seguro para garantizar la confidencialidad, integridad y disponibilidad de la información de nuestros usuarios y del inventario comercial.
                </p>
              </div>

              <div>
                <h3 className="font-serif font-bold text-base text-burgundy">2. Medidas de Blindaje Implementadas</h3>
                <ul className="list-disc pl-5 mt-1 space-y-1 text-muted-foreground">
                  <li><strong>Prevención de Inyección SQL:</strong> El 100% de las consultas a la base de datos se ejecutan a través de Sentencias Preparadas con PDO (PHP Data Objects).</li>
                  <li><strong>Sanitización y Escudo XSS:</strong> Filtrado y validación de tipos en todos los puntos de entrada para prevenir ataques de Cross-Site Scripting.</li>
                  <li><strong>Autenticación y Control de Acceso:</strong> Protección de rutas administrativas y paneles POS con sesiones seguras del lado del servidor y contraseñas cifradas.</li>
                  <li><strong>Transmisión Segura:</strong> Cifrado de datos y arquitectura desacoplada para mitigar vectores de vulnerabilidad.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-serif font-bold text-base text-burgundy">3. Advertencia Legal y Consecuencias Penales</h3>
                <p className="mt-1 text-muted-foreground">
                  Cualquier intento deliberado de vulnerar la plataforma dará lugar a las sanciones contempladas en el Código Penal Colombiano (Ley 1273 de 2009):
                </p>
                <div className="mt-2 grid gap-2">
                  <div className="p-2.5 rounded bg-cream border border-gold/30 text-xs">
                    <strong>Art. 269A (Acceso abusivo a un sistema informático):</strong> Prisión de 48 a 96 meses y multa de 100 a 1.000 SMLMV.
                  </div>
                  <div className="p-2.5 rounded bg-cream border border-gold/30 text-xs">
                    <strong>Art. 269B (Obstaculización ilegítima de sistema informático o red):</strong> Penas aplicables a denegación de servicios o ataques a servidores.
                  </div>
                  <div className="p-2.5 rounded bg-cream border border-gold/30 text-xs">
                    <strong>Art. 269D (Daño informático):</strong> Destrucción, alteración o supresión de datos del catálogo o inventario.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Pie con acciones */}
        <div className="px-6 py-3.5 border-t border-gold/20 bg-cream/90 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/terminos"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs text-burgundy/80 hover:text-burgundy font-medium hover:underline"
          >
            <span>Ver página legal completa</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <div className="flex items-center gap-2">
            {showAcceptButton && onAccept && (
              <button
                type="button"
                onClick={() => {
                  onAccept();
                  onClose();
                }}
                className="px-4 py-2 rounded-full bg-gradient-gold text-burgundy text-xs font-semibold hover:scale-[1.02] transition shadow-sm"
              >
                Aceptar Términos y Continuar
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy/90 transition"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
