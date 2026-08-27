import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CheckCircle2, Package } from "lucide-react";
import { formatCOP } from "@/lib/products";
import { loadOrder, type Order } from "@/lib/order";
import { Ornament } from "@/components/site/Ornament";
import { BackHome } from "@/components/site/BackHome";

export const Route = createFileRoute("/confirmacion")({
  head: () => ({
    meta: [
      { title: "Confirmación de compra · Artículos Religiosos Getsemaní" },
      {
        name: "description",
        content: "Confirmación de tu pedido con número de orden y resumen de los artículos solicitados.",
      },
      { property: "og:title", content: "Confirmación de compra · Getsemaní" },
      { property: "og:description", content: "Tu pedido fue registrado. Consulta el número de orden y el resumen." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Confirmacion,
});

function Confirmacion() {
  const [order, setOrder] = useState<Order | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOrder(loadOrder());
    setReady(true);
  }, []);

  if (!ready) return <div className="min-h-[50vh]" />;

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-6 py-32 text-center">
        <h1 className="font-serif text-4xl text-burgundy">No hay pedidos recientes</h1>
        <p className="mt-4 text-muted-foreground">Cuando completes un pedido verás aquí su confirmación.</p>
        <Link to="/catalogo" className="mt-8 inline-block px-8 py-3 rounded-full bg-burgundy text-ivory hover:bg-gradient-gold hover:text-burgundy transition">
          Ver catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="text-center">
        <CheckCircle2 className="w-14 h-14 text-gold mx-auto mb-5" />
        <h1 className="font-serif text-4xl sm:text-5xl text-burgundy">¡Gracias por tu pedido!</h1>
        <p className="mt-3 text-muted-foreground">
          Hemos registrado tu encargo, {order.name}. Enviaremos la confirmación a {order.email}.
        </p>
        <div className="mt-6"><Ornament /></div>
      </div>

      <div className="mt-10 rounded-lg border border-gold/40 bg-gradient-warm p-6 shadow-warm text-center">
        <p className="text-[10px] tracking-[0.3em] uppercase text-gold">Número de pedido</p>
        <p className="mt-2 font-serif text-3xl text-burgundy">{order.number}</p>
        <p className="mt-2 text-xs text-muted-foreground">
          Fecha: {new Date(order.date).toLocaleString("es-CO")}
        </p>
      </div>

      <div className="mt-8 rounded-lg border border-border bg-card p-6 shadow-card-warm">
        <div className="flex items-center gap-2 mb-5">
          <Package className="w-4 h-4 text-gold" />
          <h2 className="font-serif text-xl text-burgundy">Resumen del pedido</h2>
        </div>

        <ul className="divide-y divide-gold/15">
          {order.lines.map((l) => (
            <li key={l.id} className="py-4 flex items-center gap-4">
              <img src={l.image} alt={l.name} className="w-16 h-16 rounded-md object-cover" />
              <div className="flex-1">
                <p className="text-[10px] tracking-[0.2em] uppercase text-gold">{l.material}</p>
                <p className="font-serif text-burgundy">{l.name}</p>
                <p className="text-xs text-muted-foreground">Cantidad: {l.qty}</p>
              </div>
              <span className="font-serif text-burgundy">{formatCOP(l.price * l.qty)}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-5 space-y-2 text-sm border-t border-gold/25 pt-5">
          <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="text-burgundy">{formatCOP(order.subtotal)}</dd></div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Envío · {order.shippingName}</dt>
            <dd className="text-burgundy whitespace-nowrap">{order.shippingCost === 0 ? "Gratis" : formatCOP(order.shippingCost)}</dd>
          </div>
          {order.address && (
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Dirección</dt><dd className="text-burgundy text-right">{order.address}</dd></div>
          )}
          <div className="flex justify-between items-baseline pt-3 border-t border-gold/25">
            <dt className="text-burgundy">Total</dt>
            <dd className="font-serif text-2xl text-burgundy">{formatCOP(order.total)}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-8 text-center">
        <Link to="/catalogo" className="inline-block px-8 py-3 rounded-full bg-burgundy text-ivory hover:bg-gradient-gold hover:text-burgundy transition">
          Seguir explorando
        </Link>
      </div>
      <BackHome />
    </div>
  );
}
