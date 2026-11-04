import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, ShoppingBag, ShieldCheck, Truck, MessageCircle, Share2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { formatCOP, getProduct, getRelated, fetchProducts } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { freeShippingLabel } from "@/lib/shipping";
import { useStoreConfig } from "@/lib/storeConfig";
import { openWhatsApp, productMessage } from "@/lib/whatsapp";
import { ProductCard } from "@/components/site/ProductCard";
import { Ornament } from "@/components/site/Ornament";
import { BackHome } from "@/components/site/BackHome";
import defaultProductImg from "@/assets/default-product.png";

export const Route = createFileRoute("/producto/$id")({
  loader: async ({ params }) => {
    const products = await fetchProducts();
    const product = getProduct(products, params.id);
    if (!product) throw notFound();
    return { product, related: getRelated(products, product.id, product.category) };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} – Artículos Religiosos Getsemaní` },
          { name: "description", content: loaderData.product.shortDescription },
          { property: "og:title", content: loaderData.product.name },
          { property: "og:description", content: loaderData.product.shortDescription },
          { property: "og:image", content: loaderData.product.image },
        ]
      : [],
  }),
  component: ProductPage,
  notFoundComponent: () => (
    <div className="py-32 text-center">
      <h1 className="font-serif text-3xl text-burgundy">Producto no encontrado</h1>
      <Link to="/catalogo" className="mt-4 inline-block text-gold underline">Volver al catálogo</Link>
    </div>
  ),
  errorComponent: ({ error }) => <div className="py-32 text-center text-burgundy">{error.message}</div>,
});

function ProductPage() {
  const { product, related } = Route.useLoaderData();
  const { add } = useCart();
  const { data: storeConfig } = useStoreConfig();
  const [qty, setQty] = useState(1);

  // Lista de imágenes reales disponibles
  const gallery = product.images && product.images.length > 0 ? product.images : [product.image];
  const [activeImage, setActiveImage] = useState<string>(gallery[0] || product.image);

  return (
    <div>
      <div className="mx-auto max-w-7xl px-3 sm:px-6 py-6 sm:py-12">
        <nav className="text-xs text-muted-foreground mb-8 tracking-wide">
          <Link to="/" className="hover:text-gold">Inicio</Link> /{" "}
          <Link to="/catalogo" className="hover:text-gold">Catálogo</Link> /{" "}
          <span className="text-burgundy">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12">
          {/* Sección de Imágenes y Galería */}
          <div className="space-y-4">
            <div className="aspect-square rounded-lg overflow-hidden bg-[var(--cream)] shadow-warm border border-border flex items-center justify-center p-3 sm:p-6">
              <img
                src={activeImage || product.image}
                alt={product.name}
                width={800}
                height={800}
                onError={(e) => { e.currentTarget.src = defaultProductImg; }} className="w-full h-full object-contain transition-all duration-300 drop-shadow-md"
              />
            </div>

            {/* Solo se muestran miniaturas si hay 2 o más fotos reales */}
            {gallery.length > 1 && (
              <div className="flex flex-wrap gap-3">
                {gallery.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(src)}
                    className={`w-20 h-20 rounded-md overflow-hidden border transition shadow-sm ${
                      activeImage === src
                        ? "border-gold ring-2 ring-gold/50 scale-105"
                        : "border-border hover:border-gold opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img src={src} alt="" loading="lazy" onError={(e) => { e.currentTarget.src = defaultProductImg; }} className="w-full h-full object-contain p-1 bg-[var(--cream)]" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Información del Producto */}
          <div>
            <p className="text-gold tracking-[0.3em] text-xs uppercase mb-3">{product.categoryName || "Catálogo General"}</p>
            <h1 className="font-serif text-2xl sm:text-4xl md:text-5xl text-burgundy leading-tight">{product.name}</h1>
            <div className="mt-4 sm:mt-6 font-serif text-2xl sm:text-3xl text-burgundy font-bold">{formatCOP(product.price)}</div>
            <p className="mt-6 text-muted-foreground leading-relaxed">{product.description}</p>

            {/* Ficha técnica limpia (sin Origen) */}
            <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
              <div className="border-l-2 border-gold pl-3">
                <dt className="text-xs uppercase tracking-widest text-gold">Material</dt>
                <dd className="text-burgundy font-medium">{product.material || "General"}</dd>
              </div>
              <div className="border-l-2 border-gold pl-3">
                <dt className="text-xs uppercase tracking-widest text-gold">Disponibilidad</dt>
                <dd className="text-burgundy font-medium">{product.stock > 0 ? `${product.stock} disponibles` : "Agotado"}</dd>
              </div>
            </dl>

            <div className="mt-6 sm:mt-10 flex items-center gap-3 sm:gap-4">
              <div className="flex items-center border border-border rounded-full bg-card overflow-hidden">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-12 h-12 hover:bg-secondary text-burgundy"><Minus className="w-4 h-4 mx-auto" /></button>
                <span className="w-10 text-center text-burgundy font-medium">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="w-12 h-12 hover:bg-secondary text-burgundy"><Plus className="w-4 h-4 mx-auto" /></button>
              </div>
              <button
                onClick={() => add(product.id, qty)}
                disabled={product.stock <= 0}
                className="flex-1 h-12 rounded-full bg-burgundy text-ivory hover:bg-gradient-gold hover:text-burgundy transition-all font-medium tracking-wide flex items-center justify-center gap-2 shadow-warm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-4 h-4" /> {product.stock > 0 ? "Añadir al carrito" : "Agotado"}
              </button>
            </div>

            {/* Compra directa WhatsApp y botón compartir */}
            <button
              type="button"
              onClick={() => {
                const directMsg = [
                  `*${product.name}*`,
                  `_Consulta desde la Tienda Web_`,
                  ``,
                  `¡Hola Getsemaní! Quisiera consultar la disponibilidad de este producto:`,
                  `────────────────────`,
                  `• *Producto:* ${product.name}`,
                  product.material && product.material !== "General" ? `• *Material:* ${product.material}` : "",
                  `• *Cantidad:* ${qty} ${qty === 1 ? "unidad" : "unidades"}`,
                  `• *Total estimado:* ${formatCOP(product.price * qty)}`,
                  `────────────────────`,
                  typeof window !== "undefined" ? `• *Enlace:* ${window.location.origin}${window.location.pathname}` : "",
                  ``,
                  `¿Tienen disponibilidad y me podrían brindar más información para realizar la compra? ¡Muchas gracias!`
                ].filter(Boolean).join("\n");
                openWhatsApp(directMsg);
              }}
              className="mt-3 w-full h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium tracking-wide flex items-center justify-center gap-2 shadow-md hover:scale-[1.01] transition-all cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 text-white" /> Pregunta por WhatsApp
            </button>

            <button
              type="button"
              onClick={() => {
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(window.location.href);
                  toast.success("¡Enlace copiado al portapapeles!", {
                    description: "Compártelo con tu familia, amigos o grupo de oración.",
                  });
                } else {
                  toast.info("Enlace: " + window.location.href);
                }
              }}
              className="mt-2 w-full py-2.5 rounded-full border border-gold/30 hover:border-gold bg-cream/50 hover:bg-cream text-burgundy text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-gold" /> Compartir este artículo
            </button>

            <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2 text-burgundy"><Truck className="w-4 h-4 text-gold" /> {freeShippingLabel(storeConfig?.envio_gratis_minimo)}</div>
              <div className="flex items-center gap-2 text-burgundy"><ShieldCheck className="w-4 h-4 text-gold" /> Pago seguro</div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-gradient-warm py-20 mt-12">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl text-burgundy">Productos relacionados</h2>
              <div className="mt-4"><Ornament /></div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p: typeof related[number]) => (<ProductCard key={p.id} product={p} />))}
            </div>
          </div>
        </section>
      )}
    <BackHome />
    </div>
  );
}
