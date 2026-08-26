import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, Trash2, CheckCircle2, MessageCircle, Truck } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatCOP } from "@/lib/products";
import {
  getShippingOption,
  missingForFreeShipping,
  shippingCost,
  shippingOptions,
} from "@/lib/shipping";
import { cartMessage, openWhatsApp } from "@/lib/whatsapp";
import { Ornament } from "@/components/site/Ornament";
import { BackHome } from "@/components/site/BackHome";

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
  const [done, setDone] = useState(false);
  const [shippingId, setShippingId] = useState(shippingOptions[1].id);
  const [confirmed, setConfirmed] = useState<string | null>(null);
  const option = getShippingOption(shippingId);
  const envio = shippingCost(option, subtotal);
  const total = subtotal + envio;
  const falta = missingForFreeShipping(subtotal);

  if (done) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-32 text-center">
        <CheckCircle2 className="w-16 h-16 text-gold mx-auto mb-6" />
        <h1 className="font-serif text-4xl text-burgundy">¡Gracias por tu pedido!</h1>
        <p className="mt-4 text-muted-foreground">Hemos recibido tu encargo y te enviaremos un correo con la confirmación. Que esta compra sea fuente de bendiciones.</p>
        {confirmed && (
          <p className="mt-3 text-sm text-burgundy">Método de entrega elegido: <span className="font-medium">{confirmed}</span></p>
        )}
        <Link to="/catalogo" className="mt-8 inline-block px-8 py-3 rounded-full bg-burgundy text-ivory hover:bg-gradient-gold hover:text-burgundy transition">Seguir explorando</Link>
      </div>
    );
  }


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
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="text-center mb-10">
        <h1 className="font-serif text-5xl text-burgundy">Tu Pedido</h1>
        <div className="mt-4"><Ornament /></div>
      </div>

      <div className="grid lg:grid-cols-[1fr_380px] gap-10">
        <div className="space-y-4">
          {detailed.map(({ product, qty }) => (
            <div key={product.id} className="bg-card border border-border rounded-lg p-4 flex gap-4 shadow-card-warm">
              <img src={product.image} alt={product.name} className="w-24 h-24 rounded-md object-cover" />
              <div className="flex-1">
                <p className="text-[10px] tracking-[0.2em] uppercase text-gold">{product.material}</p>
                <h3 className="font-serif text-burgundy">{product.name}</h3>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex items-center border border-border rounded-full">
                    <button onClick={() => setQty(product.id, qty - 1)} className="w-8 h-8 text-burgundy"><Minus className="w-3 h-3 mx-auto" /></button>
                    <span className="w-8 text-center text-sm text-burgundy">{qty}</span>
                    <button onClick={() => setQty(product.id, qty + 1)} className="w-8 h-8 text-burgundy"><Plus className="w-3 h-3 mx-auto" /></button>
                  </div>
                  <button onClick={() => remove(product.id)} aria-label="Eliminar" className="text-burgundy/60 hover:text-destructive">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="font-serif text-lg text-burgundy">{formatCOP(product.price * qty)}</div>
            </div>
          ))}
          <button onClick={clear} className="text-xs text-muted-foreground hover:text-destructive">Vaciar carrito</button>

          <div className="bg-card border border-border rounded-lg p-6 shadow-card-warm mt-6">
            <div className="flex items-center gap-2 mb-4">
              <Truck className="w-4 h-4 text-gold" />
              <h2 className="font-serif text-xl text-burgundy">Opciones de envío</h2>
            </div>
            <div className="space-y-3">
              {shippingOptions.map((o) => {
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

          <button
            type="button"
            onClick={() =>
              openWhatsApp(
                cartMessage(detailed, {
                  subtotal,
                  shippingName: option.name,
                  shippingCost: envio,
                  total,
                }),
              )
            }
            className="mt-6 w-full h-12 rounded-full bg-gradient-gold text-burgundy font-medium tracking-wide flex items-center justify-center gap-2 shadow-warm hover:scale-[1.02] transition-transform"
          >
            <MessageCircle className="w-4 h-4" /> Pedir por WhatsApp
          </button>

          <form onSubmit={(e) => { e.preventDefault(); setConfirmed(option.name); clear(); setDone(true); }} className="mt-6 space-y-3">
            <input required placeholder="Nombre completo" className="w-full h-11 px-4 rounded-md bg-cream border border-border focus:outline-none focus:border-gold text-sm" />
            <input required type="email" placeholder="Correo electrónico" className="w-full h-11 px-4 rounded-md bg-cream border border-border focus:outline-none focus:border-gold text-sm" />
            {option.id !== "tienda" && (
              <input required placeholder="Dirección de envío" className="w-full h-11 px-4 rounded-md bg-cream border border-border focus:outline-none focus:border-gold text-sm" />
            )}
            <input required placeholder="Número de tarjeta" className="w-full h-11 px-4 rounded-md bg-cream border border-border focus:outline-none focus:border-gold text-sm" />
            <div className="rounded-md bg-cream/70 border border-gold/30 px-4 py-3 text-xs text-burgundy/80 space-y-1">
              <div className="flex justify-between"><span>Envío ({option.name})</span><span>{envio === 0 ? "Gratis" : formatCOP(envio)}</span></div>
              <div className="flex justify-between font-medium text-burgundy"><span>Total a pagar</span><span>{formatCOP(total)}</span></div>
            </div>
            <button className="w-full h-12 rounded-full bg-burgundy text-ivory hover:bg-gradient-gold hover:text-burgundy transition font-medium tracking-wide">
              Confirmar pedido
            </button>
            <p className="text-[11px] text-center text-muted-foreground">Pago cifrado y protegido</p>
          </form>

        </aside>
      </div>
    <BackHome />
    </div>
  );
}
