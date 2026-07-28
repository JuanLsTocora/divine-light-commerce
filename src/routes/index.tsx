import { createFileRoute, Link } from "@tanstack/react-router";
import { Truck, ShieldCheck, BadgeCheck, Quote } from "lucide-react";
import hero from "@/assets/hero.jpg";
import { categories, products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { Ornament } from "@/components/site/Ornament";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Luz Divina · Fe, Devoción y Espiritualidad" },
      { name: "description", content: "Descubre nuestra colección de artículos religiosos elaborados con tradición artesanal." },
      { property: "og:title", content: "Luz Divina · Fe, Devoción y Espiritualidad" },
      { property: "og:description", content: "Descubre nuestra colección de artículos religiosos elaborados con tradición artesanal." },
    ],
  }),
  component: Home,
});

const testimonios = [
  { name: "María González", text: "El rosario llegó perfectamente embalado, con una tarjeta bendecida. Se nota el cuidado en cada detalle.", role: "Madrid" },
  { name: "Padre Antonio R.", text: "El cáliz tiene una factura preciosa. Lo uso en la celebración diaria y los feligreses lo han notado.", role: "Sevilla" },
  { name: "Carmen Vidal", text: "Compré la Virgen para mi madre y se emocionó. Calidad excepcional y atención muy humana.", role: "Valencia" },
];

function Home() {
  const featured = products.filter((p) => p.featured);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={hero} alt="" width={1920} height={1088} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.18_0.06_25/0.85)] via-[oklch(0.22_0.07_25/0.6)] to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 py-24 text-ivory">
          <p className="text-gold tracking-[0.4em] text-xs uppercase mb-5">Desde 1962</p>
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] max-w-2xl">
            Fe, Devoción <br />
            <span className="text-gold italic">y Espiritualidad</span>
          </h1>
          <p className="mt-6 max-w-lg text-ivory/85 text-lg leading-relaxed">
            Artículos religiosos seleccionados con esmero, para acompañar cada oración y bendecir cada hogar.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/catalogo"
              className="px-8 py-4 rounded-full bg-gradient-gold text-burgundy font-medium tracking-wide hover:scale-105 transition-transform shadow-warm"
            >
              Ver Catálogo
            </Link>
            <Link
              to="/nosotros"
              className="px-8 py-4 rounded-full border border-gold/60 text-ivory hover:bg-ivory/10 transition"
            >
              Nuestra historia
            </Link>
          </div>
        </div>
      </section>

      {/* Categorías */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-gold tracking-[0.3em] text-xs uppercase mb-3">Explora</p>
          <h2 className="font-serif text-4xl md:text-5xl text-burgundy">Categorías Destacadas</h2>
          <div className="mt-6"><Ornament /></div>
        </div>
        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((c, i) => (
            <Link
              key={c.id}
              to="/catalogo"
              search={{ cat: c.id }}
              className={`group relative rounded-lg overflow-hidden bg-gradient-to-br from-cream to-secondary border border-border hover:border-gold transition-all p-8 shadow-card-warm hover:shadow-warm hover:-translate-y-1 duration-500 ${i === 0 ? "lg:col-span-1" : ""}`}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <span className="font-serif text-burgundy">{i + 1}</span>
              </div>
              <h3 className="font-serif text-xl text-burgundy mb-2">{c.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-gradient-warm py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="text-gold tracking-[0.3em] text-xs uppercase mb-3">Más amados</p>
              <h2 className="font-serif text-4xl md:text-5xl text-burgundy">Los preferidos por los fieles</h2>
            </div>
            <Link to="/catalogo" className="text-burgundy underline-offset-4 hover:underline hover:text-gold">Ver todos →</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid md:grid-cols-3 gap-x-12 gap-y-10">
          {[
            { icon: Truck, label: "Envío", title: "Envío gratis", text: "En pedidos superiores a 50€ a toda España peninsular." },
            { icon: ShieldCheck, label: "Confianza", title: "Pago seguro", text: "Transacciones cifradas y métodos de pago verificados." },
            { icon: BadgeCheck, label: "Autenticidad", title: "Productos auténticos", text: "Bendecidos y elaborados por artesanos devotos." },
          ].map((t) => (
            <div key={t.title} className="flex items-start gap-5">
              <div className="shrink-0 w-14 h-14 rounded-full bg-burgundy flex items-center justify-center shadow-warm">
                <t.icon className="w-6 h-6 text-gold" />
              </div>
              <div>
                <p className="text-gold tracking-[0.3em] text-[10px] uppercase mb-1">{t.label}</p>
                <h3 className="font-serif text-xl text-burgundy leading-tight">{t.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonios */}
      <section className="bg-gradient-burgundy text-ivory py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-14">
            <p className="text-gold tracking-[0.3em] text-xs uppercase mb-3">Voces de fe</p>
            <h2 className="font-serif text-4xl md:text-5xl">Lo que dicen nuestros clientes</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonios.map((t) => (
              <figure key={t.name} className="bg-ivory/5 border border-gold/30 rounded-lg p-8 backdrop-blur">
                <Quote className="w-8 h-8 text-gold mb-4" />
                <blockquote className="text-ivory/90 italic leading-relaxed">"{t.text}"</blockquote>
                <figcaption className="mt-6">
                  <div className="font-serif text-gold">{t.name}</div>
                  <div className="text-xs text-ivory/60 tracking-widest uppercase">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
