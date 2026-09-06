import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, ShoppingBag, ShieldCheck, Truck, MessageCircle } from "lucide-react";
import { formatCOP, getProduct, getRelated, fetchProducts } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { freeShippingLabel } from "@/lib/shipping";
import { openWhatsApp, productMessage } from "@/lib/whatsapp";
import { ProductCard } from "@/components/site/ProductCard";
import { Ornament } from "@/components/site/Ornament";
import { BackHome } from "@/components/site/BackHome";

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
  const [qty, setQty] = useState(1);

  // Lista de imágenes reales disponibles
  const gallery = product.images && product.images.length > 0 ? product.images : [product.image];
  const [activeImage, setActiveImage] = useState<string>(gallery[0] || product.image);

  return (
    <div>
      <div className="mx-auto max-w-7xl px-6 py-12">
        <nav className="text-xs text-muted-foreground mb-8 tracking-wide">
          <Link to="/" className="hover:text-gold">Inicio</Link> /{" "}
          <Link to="/catalogo" className="hover:text-gold">Catálogo</Link> /{" "}
          <span className="text-burgundy">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Sección de Imágenes y Galería */}
          <div className="space-y-4">
            <div className="aspect-square rounded-lg overflow-hidden bg-card shadow-warm border border-border flex items-center justify-center">
              <img
                src={activeImage || product.image}
                alt={product.name}
                width={800}
                height={800}
                className="w-full h-full object-cover transition-all duration-300"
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
                    <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Información del Producto */}
          <div>
            <p className="text-gold tracking-[0.3em] text-xs uppercase mb-3">{product.categoryName || "Catálogo General"}</p>
            <h1 className="font-serif text-4xl md:text-5xl text-burgundy leading-tight">{product.name}</h1>
            <div className="mt-6 font-serif text-3xl text-burgundy">{formatCOP(product.price)}</div>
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

            <div className="mt-10 flex items-center gap-4">
              <div className="flex items-center border border-border rounded-full bg-card overflow-hidden">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-12 h-12 hover:bg-secondary text-burgundy"><Minus className="w-4 h-4 mx-auto" /></button>
                <span className="w-10 text-center text-burgundy font-medium">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="w-12 h-12 hover:bg-secondary text-burgundy"><Plus className="w-4 h-4 mx-auto" /></button>
              </div>
              <button
                onClick={() => add(product.id, qty)}
                disabled={product.stock <= 0}
                className="flex-1 h-12 rounded-full bg-burgundy text-ivory hover:bg-gradient-gold hover:text-burgundy transition-all font-medium tracking-wide flex items-center justify-center gap-2 shadow-warm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-4 h-4" /> {product.stock > 0 ? "Añadir al carrito" : "Agotado"}
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                openWhatsApp(
                  productMessage(product, qty, typeof window !== "undefined" ? `${window.location.origin}${window.location.pathname}` : undefined),
                )
              }
              className="mt-4 w-full h-12 rounded-full bg-gradient-gold text-burgundy font-medium tracking-wide flex items-center justify-center gap-2 shadow-warm hover:scale-[1.02] transition-transform"
            >
              <MessageCircle className="w-4 h-4" /> Preguntar por WhatsApp
            </button>

            <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2 text-burgundy"><Truck className="w-4 h-4 text-gold" /> {freeShippingLabel()}</div>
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
