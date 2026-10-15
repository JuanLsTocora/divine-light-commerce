import { createFileRoute, Link } from "@tanstack/react-router";
import { Ornament } from "@/components/site/Ornament";
import { BackHome } from "@/components/site/BackHome";
import { Scale, ShieldCheck, Lock, FileText, CheckCircle2, Phone, Mail, MapPin } from "lucide-react";

export const Route = createFileRoute("/terminos")({
  head: () => ({
    meta: [
      { title: "Términos, Condiciones y Habeas Data - Artículos Religiosos Getsemaní" },
      { name: "description", content: "Términos comerciales, política de protección de datos (Ley 1581 de 2012) y seguridad informática (Ley 1273 de 2009)." },
    ],
  }),
  component: TerminosPage,
});

function TerminosPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="text-center mb-12">
        <div className="w-14 h-14 rounded-full bg-gradient-gold mx-auto flex items-center justify-center shadow-warm">
          <Scale className="w-7 h-7 text-burgundy" />
        </div>
        <h1 className="mt-6 font-serif text-4xl md:text-5xl text-burgundy">
          Marco Legal y Normativa
        </h1>
        <p className="mt-3 text-sm md:text-base text-muted-foreground max-w-xl mx-auto">
          Términos Comerciales, Protección de Datos Personales (Ley 1581 de 2012) y Seguridad de la Información (Ley 1273 de 2009) en el Ecosistema GETSEMANÍ.
        </p>
        <div className="mt-5">
          <Ornament />
        </div>
      </div>

      <div className="space-y-10 text-burgundy/90 leading-relaxed text-sm md:text-base">
        {/* SECCIÓN 1: TÉRMINOS Y CONDICIONES COMERCIALES */}
        <section className="bg-card border border-gold/40 rounded-xl p-6 md:p-8 shadow-card-warm space-y-5">
          <div className="flex items-center gap-3 border-b border-gold/20 pb-4">
            <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center text-gold shrink-0">
              <FileText className="w-5 h-5 text-burgundy" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-burgundy">
                1. Términos y Condiciones Comerciales
              </h2>
              <p className="text-xs text-muted-foreground">
                Estatuto del Consumidor • Ley 1480 de 2011 de Colombia
              </p>
            </div>
          </div>

          <div className="space-y-4 text-xs md:text-sm text-burgundy/80">
            <div>
              <h3 className="font-semibold text-burgundy text-base">1.1. Naturaleza del Servicio</h3>
              <p className="mt-1 text-muted-foreground">
                <strong>Artículos Religiosos Getsemaní</strong> pone a disposición de sus clientes y visitantes este portal web interactivo que opera como catálogo digital y gestor de pedidos para piezas religiosas, arte sacro, imaginería y devocionales.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-burgundy text-base">1.2. Pedidos y Confirmación por WhatsApp</h3>
              <p className="mt-1 text-muted-foreground">
                Cada solicitud realizada a través de la cesta de compras genera un número único de orden y un enlace directo a nuestra línea de WhatsApp empresarial (<strong>+57 315 733 5368</strong>). La orden se perfecciona y formaliza una vez un asesor confirme los datos de entrega y verifique el respectivo comprobante de pago.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-burgundy text-base">1.3. Disponibilidad de Stock</h3>
              <p className="mt-1 text-muted-foreground">
                La publicación de artículos en el catálogo web está sujeta a la disponibilidad real en bodega e inventario de tienda física. En el evento imprevisto de agotamiento de inventario tras enviada la solicitud, el cliente será contactado de inmediato para ofrecerle opciones de reposición, artículos similares o la cancelación sin costo alguno.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-burgundy text-base">1.4. Medios de Pago Habilitados</h3>
              <p className="mt-1 text-muted-foreground">
                Los pagos se realizan mediante canales electrónicos y bancarios debidamente verificables en Colombia:
              </p>
              <ul className="list-disc pl-5 mt-1 space-y-1 text-muted-foreground">
                <li>Billeteras digitales: <strong>Nequi</strong> y <strong>Daviplata</strong>.</li>
                <li>Transferencia a cuenta autorizada <strong>Bancolombia</strong>.</li>
                <li><strong>Efectivo contra entrega</strong> (servicio exclusivo para el perímetro urbano de Neiva).</li>
              </ul>
              <p className="text-xs text-burgundy/70 mt-1 italic">
                *Getsemaní no solicita ni almacena datos de tarjetas de crédito o credenciales bancarias.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-burgundy text-base">1.5. Garantía y Reclamaciones</h3>
              <p className="mt-1 text-muted-foreground">
                Conforme al Estatuto del Consumidor, todos los artículos cuentan con garantía por desperfectos de fabricación o daños imputables al transporte. El cliente dispone de cinco (5) días hábiles tras recibir el producto para radicar su solicitud con evidencia fotográfica.
              </p>
            </div>
          </div>
        </section>

        {/* SECCIÓN 2: POLÍTICA DE TRATAMIENTO DE DATOS PERSONALES */}
        <section className="bg-card border border-gold/40 rounded-xl p-6 md:p-8 shadow-card-warm space-y-5">
          <div className="flex items-center gap-3 border-b border-gold/20 pb-4">
            <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center text-gold shrink-0">
              <ShieldCheck className="w-5 h-5 text-burgundy" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-burgundy">
                2. Política de Tratamiento de Datos Personales
              </h2>
              <p className="text-xs text-muted-foreground">
                Habeas Data • Ley 1581 de 2012 y Decreto 1377 de 2013
              </p>
            </div>
          </div>

          <div className="space-y-4 text-xs md:text-sm text-burgundy/80">
            <div>
              <h3 className="font-semibold text-burgundy text-base">2.1. Identificación del Responsable</h3>
              <p className="mt-1 text-muted-foreground">
                El responsable del tratamiento de sus datos personales es <strong>Artículos Religiosos Getsemaní</strong>, ubicado en Neiva, Huila. Correo de contacto: <strong>getsemani.neiva@gmail.com</strong>.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-burgundy text-base">2.2. Datos Recolectados y Finalidad Exclusiva</h3>
              <p className="mt-1 text-muted-foreground">
                Los datos solicitados en el checkout (nombre completo, número telefónico, dirección y correo electrónico) son utilizados <strong>estrictamente</strong> para:
              </p>
              <ul className="list-disc pl-5 mt-1 space-y-1 text-muted-foreground">
                <li>Gestión, despacho y seguimiento logístico del pedido solicitado.</li>
                <li>Comunicación directa vía WhatsApp para confirmación de entrega y envío de comprobantes.</li>
                <li>Facturación comercial de conformidad con los requerimientos legales vigentes.</li>
                <li>Atención y trámite de garantías, peticiones o reclamos.</li>
              </ul>
              <div className="p-3 rounded-lg bg-gold/10 border border-gold/30 mt-2 text-xs">
                <strong>Compromiso de Privacidad:</strong> Getsemaní garantiza que no comercializa, no cede ni transfiere bases de datos a terceras partes bajo ningún concepto comercial.
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-burgundy text-base">2.3. Derechos de los Titulares (Derechos ARCO)</h3>
              <p className="mt-1 text-muted-foreground">
                En cumplimiento del Artículo 8 de la Ley 1581 de 2012, el titular de la información podrá en cualquier momento:
              </p>
              <ul className="list-disc pl-5 mt-1 space-y-1 text-muted-foreground">
                <li><strong>Conocer, actualizar y rectificar</strong> sus datos personales registrados.</li>
                <li><strong>Solicitar constancia</strong> de la autorización expresa brindada al momento de la compra.</li>
                <li><strong>Revocar la autorización</strong> y/o solicitar la eliminación total de sus datos cuando considere que no se respetan sus derechos constitucionales.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-burgundy text-base">2.4. Canales para el Ejercicio de Habeas Data</h3>
              <p className="mt-1 text-muted-foreground">
                Para elevar cualquier consulta o reclamo de datos personales, puede escribir al correo <strong>getsemani.neiva@gmail.com</strong> o a la línea de WhatsApp <strong>+57 315 733 5368</strong> indicando nombre y cédula.
              </p>
            </div>
          </div>
        </section>

        {/* SECCIÓN 3: SEGURIDAD INFORMÁTICA Y DELITOS INFORMÁTICOS */}
        <section className="bg-card border border-gold/40 rounded-xl p-6 md:p-8 shadow-card-warm space-y-5">
          <div className="flex items-center gap-3 border-b border-gold/20 pb-4">
            <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center text-gold shrink-0">
              <Lock className="w-5 h-5 text-burgundy" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-burgundy">
                3. Seguridad y Protección de Sistemas
              </h2>
              <p className="text-xs text-muted-foreground">
                Protección contra Delitos Informáticos • Ley 1273 de 2009 de Colombia
              </p>
            </div>
          </div>

          <div className="space-y-4 text-xs md:text-sm text-burgundy/80">
            <div>
              <h3 className="font-semibold text-burgundy text-base">3.1. Protección Integral de la Infraestructura</h3>
              <p className="mt-1 text-muted-foreground">
                La plataforma web, la API REST y el sistema administrativo POS del Ecosistema GETSEMANÍ cuentan con mecanismos activos de seguridad informática diseñados para resguardar la confidencialidad, autenticidad y continuidad operativa:
              </p>
              <ul className="list-disc pl-5 mt-1 space-y-1 text-muted-foreground">
                <li><strong>Blindaje contra SQL Injection:</strong> Utilización estricta de Sentencias Preparadas mediante PDO en todos los puntos de acceso a datos.</li>
                <li><strong>Prevención de Cross-Site Scripting (XSS):</strong> Filtrado y sanitización rigurosa de entradas de texto y parámetros de solicitud.</li>
                <li><strong>Control de Acceso y Sesiones Seguras:</strong> Protección de módulos POS y áreas administrativas restringidas a personal explícitamente autorizado.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-burgundy text-base">3.2. Advertencia Legal sobre Delitos Informáticos</h3>
              <p className="mt-1 text-muted-foreground">
                Cualquier intento de acceso ilícito, interceptación o daño informático contra los servidores, bases de datos o APIs de Artículos Religiosos Getsemaní constituye una conducta tipificada penalmente por la <strong>Ley 1273 de 2009</strong>:
              </p>
              <div className="grid gap-2 mt-2">
                <div className="p-3 rounded bg-cream border border-gold/30 text-xs">
                  <strong>Artículo 269A - Acceso abusivo a un sistema informático:</strong> El que sin autorización acceda en todo o en parte a un sistema informático incurrirá en pena de prisión de 48 a 96 meses y multa de 100 a 1.000 SMLMV.
                </div>
                <div className="p-3 rounded bg-cream border border-gold/30 text-xs">
                  <strong>Artículo 269D - Daño informático:</strong> El que sin autorización destruya, dañe, borre, deteriore o altere datos informáticos incurrirá en prisión de 48 a 96 meses.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Canales de Contacto */}
        <div className="bg-gradient-warm border border-gold/40 rounded-xl p-6 text-center space-y-3">
          <h3 className="font-serif text-lg font-bold text-burgundy">
            Atención al Consumidor y Consultas Legales
          </h3>
          <p className="text-xs text-muted-foreground max-w-md mx-auto">
            Para dudas sobre estas disposiciones, puede comunicarse a través de nuestros canales oficiales:
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-xs text-burgundy pt-2">
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-gold" /> Neiva, Huila, Colombia</span>
            <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-gold" /> +57 315 733 5368</span>
            <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-gold" /> getsemani.neiva@gmail.com</span>
          </div>
        </div>
      </div>

      <BackHome />
    </div>
  );
}
