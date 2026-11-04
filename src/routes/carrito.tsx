import { LegalModal, LegalTab } from "@/components/site/LegalModal";
import { API_URL } from '@/config';
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, Trash2, MessageCircle, Truck } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatCOP } from "@/lib/products";
import {
  getShippingOption,
  missingForFreeShipping,
  shippingCost,
  buildShippingOptions,
} from "@/lib/shipping";
import { useStoreConfig } from "@/lib/storeConfig";
import { cartMessage, openWhatsApp } from "@/lib/whatsapp";
import { makeOrderNumber, saveOrder, toOrderLines, type Order } from "@/lib/order";
import { Ornament } from "@/components/site/Ornament";
import { BackHome } from "@/components/site/BackHome";
import defaultProductImg from "@/assets/default-product.png";

export const Route = createFileRoute("/carrito")({
  head: () => ({
    meta: [
      { title: "Carrito · Artículos Religiosos Getsemaní" },
      { name: "description", content: "Revisa y finaliza tu pedido en Artículos Religiosos Getsemaní." },
    ],
  }),
  component: Cart,
});

function Cart() {
  const { detailed, setQty, remove, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const { data: storeConfig } = useStoreConfig();
  const neivaCost = storeConfig?.costo_envio_neiva;
  const freeThreshold = storeConfig?.envio_gratis_minimo;
  const currentOptions = buildShippingOptions(neivaCost);
  const [shippingId, setShippingId] = useState("neiva");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showLegalModal, setShowLegalModal] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<LegalTab>("terminos");
  const option = getShippingOption(shippingId, neivaCost);
  const envio = shippingCost(option, subtotal, freeThreshold);
  const total = subtotal + envio;
  const falta = missingForFreeShipping(subtotal, freeThreshold);

  const handleCheckout = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!acceptedTerms) {
      alert("Por favor acepta los Términos y Condiciones y la Política de Tratamiento de Datos Personales para continuar.");
      return;
    }
    if (isSubmitting) return;
    setIsSubmitting(true);
    
    try {
      const form = new FormData(e.currentTarget);
      const lines = toOrderLines(detailed);
      const metodo_pago = String(form.get("metodo_pago") ?? "");
      const nombre = String(form.get("nombre") ?? "");
      const correo = String(form.get("correo") ?? "");
      const direccion = form.get("direccion") ? String(form.get("direccion")) : undefined;
      
      const res = await fetch(`${API_URL}?action=crear_pedido`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          total,
          subtotal,
          metodo_pago,
          cliente: {
            nombre,
            correo,
            direccion: direccion || "",
            envio_nombre: option.name,
            envio_costo: envio,
          },
          lines: lines.map(l => ({ productId: l.id, qty: l.qty, price: l.price }))
        })
      });
      
      const data = await res.json();
      if (data.status !== 'success') {
        throw new Error(data.mensaje || "Error al procesar pedido");
      }

      const orderNumber = data.numero_venta || makeOrderNumber();

      const order: Order = {
        number: orderNumber,
        date: new Date().toISOString(),
        name: nombre,
        email: correo,
        address: direccion,
        shippingName: option.name,
        shippingCost: envio,
        subtotal,
        total,
        paymentMethod: metodo_pago,
        lines,
      };
      saveOrder(order);
      
      const msg = cartMessage(detailed, {
        subtotal,
        shippingName: option.name,
        shippingCost: envio,
        total,
      }) + `\n\n💵 *Método de pago:* ${metodo_pago}\n🔖 *Número de pedido:* ${orderNumber}`;
      openWhatsApp(msg);
      
      clear();
      navigate({ to: "/confirmacion" });
    } catch (error: any) {
      alert("Error al procesar el pedido: " + error.message);
      setIsSubmitting(false);
    }
  };




  if (detailed.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-6 py-32 text-center">
        <h1 className="font-serif text-4xl text-burgundy">Tu carrito está vacío</h1>
        <p className="mt-4 text-muted-foreground">Aún no has añadido ningún artículo a tu cesta.</p>
        <Link to="/catalogo" className="mt-8 inline-block px-8 py-3 rounded-full bg-burgundy text-ivory hover:bg-gradient-gold hover:text-burgundy transition">Ver catálogo</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-3 sm:px-6 py-8 sm:py-16">
      <div className="text-center mb-10">
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-burgundy">Tu Pedido</h1>
        <div className="mt-4"><Ornament /></div>
      </div>

      <div className="grid lg:grid-cols-[1fr_380px] gap-10">
        <div className="space-y-4">
          {detailed.map(({ product, qty }) => (
            <div key={product.id} className="bg-card border border-border rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row gap-3 sm:gap-4 shadow-card-warm items-stretch sm:items-center justify-between">
              <div className="flex gap-3 sm:gap-4 items-center flex-1 min-w-0">
                <img src={product.image || defaultProductImg} onError={(e) => { e.currentTarget.src = defaultProductImg; }} alt={product.name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-contain p-1 bg-[var(--cream)] border border-border/50 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-gold font-medium truncate">{product.material}</p>
                  <h3 className="font-serif text-xs sm:text-base text-burgundy font-medium leading-snug line-clamp-2">{product.name}</h3>
                  <div className="sm:hidden font-serif text-xs sm:text-sm font-bold text-burgundy mt-1">{formatCOP(product.price * qty)}</div>
                </div>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-6 pt-2 sm:pt-0 border-t sm:border-t-0 border-gold/15">
                <div className="flex items-center border border-border rounded-full bg-card">
                  <button onClick={() => setQty(product.id, qty - 1)} className="w-7 h-7 sm:w-8 sm:h-8 text-burgundy flex items-center justify-center cursor-pointer"><Minus className="w-3 h-3 mx-auto" /></button>
                  <span className="w-7 sm:w-8 text-center text-xs sm:text-sm text-burgundy font-medium">{qty}</span>
                  <button onClick={() => setQty(product.id, qty + 1)} className="w-7 h-7 sm:w-8 sm:h-8 text-burgundy flex items-center justify-center cursor-pointer"><Plus className="w-3 h-3 mx-auto" /></button>
                </div>
                <button onClick={() => remove(product.id)} aria-label="Eliminar" className="text-burgundy/60 hover:text-destructive p-1 cursor-pointer">
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="hidden sm:block font-serif text-base sm:text-lg text-burgundy font-bold text-right min-w-[90px]">{formatCOP(product.price * qty)}</div>
              </div>
            </div>
          ))}
          <button onClick={clear} className="text-xs text-muted-foreground hover:text-destructive">Vaciar carrito</button>

          <div className="bg-card border border-border rounded-lg p-6 shadow-card-warm mt-6">
            <div className="flex items-center gap-2 mb-4">
              <Truck className="w-4 h-4 text-gold" />
              <h2 className="font-serif text-xl text-burgundy">Opciones de envío</h2>
            </div>
            <div className="space-y-3">
              {currentOptions.map((o) => {
                const cost = shippingCost(o, subtotal);
                const active = o.id === shippingId;
                return (
                  <label
                    key={o.id}
                    className={`flex items-start gap-3 rounded-md border p-4 cursor-pointer transition ${active ? "border-gold bg-cream" : "border-border hover:border-gold/60"}`}
                  >
                    <input
                      type="radio"
                      name="envio"
                      value={o.id}
                      checked={active}
                      onChange={() => setShippingId(o.id)}
                      className="mt-1 accent-[var(--gold)]"
                    />
                    <span className="flex-1">
                      <span className="block font-medium text-burgundy text-sm">{o.name}</span>
                      <span className="block text-xs text-muted-foreground mt-0.5">{o.eta}</span>
                    </span>
                    <span className="font-serif text-burgundy whitespace-nowrap">
                      {cost === 0 ? "Gratis" : formatCOP(cost)}
                    </span>
                  </label>
                );
              })}
            </div>
            {falta > 0 && (
              <p className="mt-4 text-xs text-burgundy/70">
                Te faltan {formatCOP(falta)} para obtener envío gratis.
              </p>
            )}
          </div>
        </div>

        <aside className="bg-gradient-warm border border-gold/40 rounded-lg p-8 h-fit shadow-warm">
          <h2 className="font-serif text-2xl text-burgundy mb-6">Resumen</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="text-burgundy">{formatCOP(subtotal)}</dd></div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Envío · {option.name}</dt>
              <dd className="text-burgundy whitespace-nowrap">{envio === 0 ? "Gratis" : formatCOP(envio)}</dd>
            </div>
          </dl>
          <div className="my-5 border-t border-gold/30" />
          <div className="flex justify-between items-baseline">
            <span className="text-burgundy">Total</span>
            <span className="font-serif text-3xl text-burgundy">{formatCOP(total)}</span>
          </div>

          <form onSubmit={handleCheckout} className="mt-6 space-y-3">
            <input required name="nombre" placeholder="Nombre completo" className="w-full h-11 px-4 rounded-md bg-cream border border-border focus:outline-none focus:border-gold text-sm" />
            <input required name="correo" type="email" placeholder="Correo electrónico" className="w-full h-11 px-4 rounded-md bg-cream border border-border focus:outline-none focus:border-gold text-sm" />
            {option.id !== "tienda" && (
              <input required name="direccion" placeholder="Dirección de envío" className="w-full h-11 px-4 rounded-md bg-cream border border-border focus:outline-none focus:border-gold text-sm" />
            )}
            <select required name="metodo_pago" defaultValue="" className="w-full h-11 px-4 rounded-md bg-cream border border-border focus:outline-none focus:border-gold text-sm text-burgundy">
              <option value="" disabled>Selecciona un método de pago</option>
              <option value="Nequi">Nequi</option>
              <option value="Daviplata">Daviplata</option>
              <option value="Transferencia Bancolombia">Transferencia Bancolombia</option>
              <option value="Efectivo contra entrega">Efectivo contra entrega</option>
            </select>
            <div className="rounded-md bg-cream/70 border border-gold/30 px-4 py-3 text-xs text-burgundy/80 space-y-1">
              <div className="flex justify-between"><span>Envío ({option.name})</span><span>{envio === 0 ? "Gratis" : formatCOP(envio)}</span></div>
              <div className="flex justify-between font-medium text-burgundy"><span>Total a pagar</span><span>{formatCOP(total)}</span></div>
            </div>
            {/* Checkbox obligatorio Términos y Política de Datos (Ley 1581 de 2012) */}
            <div className="rounded-lg bg-cream/90 border border-gold/40 p-3.5 space-y-2 shadow-sm">
              <div className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  id="acepta-terminos"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-gold text-burgundy focus:ring-gold accent-[var(--gold)] cursor-pointer shrink-0"
                />
                <label htmlFor="acepta-terminos" className="text-xs text-burgundy leading-snug cursor-pointer select-none">
                  He leído y acepto los{" "}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setLegalModalTab("terminos");
                      setShowLegalModal(true);
                    }}
                    className="font-semibold text-burgundy underline decoration-gold hover:text-gold transition-colors"
                  >
                    Términos y Condiciones
                  </button>{" "}
                  y la{" "}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setLegalModalTab("datos");
                      setShowLegalModal(true);
                    }}
                    className="font-semibold text-burgundy underline decoration-gold hover:text-gold transition-colors"
                  >
                    Política de Tratamiento de Datos Personales (Ley 1581 de 2012)
                  </button>.
                </label>
              </div>
              {!acceptedTerms && (
                <p className="text-[10.5px] text-burgundy/70 pl-6.5 font-medium">
                  * Casilla obligatoria para poder formalizar y enviar tu pedido.
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !acceptedTerms}
              className="w-full h-12 rounded-full bg-gradient-gold text-burgundy font-medium tracking-wide disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-warm hover:scale-[1.02] transition-transform"
            >
              <MessageCircle className="w-4 h-4" /> {isSubmitting ? "Procesando..." : "Confirmar y Pagar por WhatsApp"}
            </button>
            <p className="text-[11px] text-center text-muted-foreground">Pago cifrado y protegido</p>
          </form>

        </aside>
      </div>
    <LegalModal
        isOpen={showLegalModal}
        onClose={() => setShowLegalModal(false)}
        initialTab={legalModalTab}
        showAcceptButton={!acceptedTerms}
        onAccept={() => setAcceptedTerms(true)}
      />
      <BackHome />
    </div>
  );
}

