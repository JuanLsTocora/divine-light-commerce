import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import hero from "@/assets/hero.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import { useProducts, useBanners } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Artículos Religiosos Getsemaní – Fe, Devoción y Espiritualidad" },
      { name: "description", content: "Artículos religiosos seleccionados con esmero para acompañar cada oración y bendecir cada hogar." },
      { property: "og:title", content: "Artículos Religiosos Getsemaní – Fe, Devoción y Espiritualidad" },
      { property: "og:description", content: "Artículos religiosos seleccionados con esmero para acompañar cada oración y bendecir cada hogar." },
    ],
  }),
  component: Home,
});

const defaultSlides = [
  { 
    src: hero, 
    alt: "Rincón de oración con velas y rosarios", 
    title: "Fe, Devoción y Espiritualidad", 
    description: "Artículos religiosos seleccionados con esmero, para acompañar cada oración y bendecir cada hogar." 
  },
  { 
    src: hero2, 
    alt: "Altar iluminado con luz dorada y artículos religiosos", 
    title: "Encuentra la Paz en tu Hogar", 
    description: "Objetos sagrados para fortalecer tu fe en el día a día." 
  },
  { 
    src: hero3, 
    alt: "Cáliz dorado junto a una Biblia", 
    title: "Tradición y Devoción Viva", 
    description: "La mejor selección de imaginería y arte sacro para tu familia." 
  },
];

function Home() {
  const [i, setI] = useState(0);
  const { data: bestSellersData = [], isLoading: isLoadingBest } = useProducts('vendidos');
  const { data: latestData = [], isLoading: isLoadingLatest } = useProducts('nuevos');
  const { data: banners = [], isLoading: isLoadingBanners } = useBanners();

  const slides = banners.length > 0 
    ? banners.map(b => ({
        src: b.image,
        alt: b.title || "Banner Getsemaní",
        title: b.title || "Fe, Devoción y Espiritualidad",
        description: b.description || "Artículos religiosos seleccionados con esmero."
      }))
    : defaultSlides;

  useEffect(() => {
    if (slides.length <= 1) return;
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);

  const go = (n: number) => setI((p) => (p + n + slides.length) % slides.length);

  const bestSellers = bestSellersData.slice(0, 4);
  const latest = latestData.slice(0, 4);
  const currentSlide = slides[i] || slides[0] || defaultSlides[0];

  return (
    <>
    <section className="relative min-h-[88vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        {slides.map((s, idx) => (
          <img
            key={s.src + idx}
            src={s.src}
            alt={idx === i ? s.alt : ""}
            width={1920}
            height={1088}
            loading={idx === 0 ? undefined : "lazy"}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${idx === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.18_0.06_25/0.85)] via-[oklch(0.22_0.07_25/0.6)] to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-24 text-ivory">
        <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] max-w-2xl transition-all duration-500">
          {currentSlide.title}
        </h1>
        <p className="mt-6 max-w-lg text-ivory/85 text-lg leading-relaxed transition-all duration-500">
          {currentSlide.description}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            to="/catalogo"
            className="px-8 py-4 rounded-full bg-gradient-gold text-burgundy font-medium tracking-wide hover:scale-105 transition-transform shadow-warm"
          >
            Ver Catálogo
          </Link>
        </div>
      </div>

      {slides.length > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            aria-label="Anterior"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-gold/50 text-ivory hover:bg-gold hover:text-burgundy transition flex items-center justify-center backdrop-blur"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Siguiente"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-gold/50 text-ivory hover:bg-gold hover:text-burgundy transition flex items-center justify-center backdrop-blur"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
            {slides.map((s, idx) => (
              <button
                key={s.src + idx}
                onClick={() => setI(idx)}
                aria-label={`Ir a la imagen ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${idx === i ? "w-8 bg-gradient-gold" : "w-2 bg-ivory/50 hover:bg-ivory"}`}
              />
            ))}
          </div>
        </>
      )}
    </section>

    <section className="bg-parchment py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-gold mb-2">Los favoritos</p>
            <h2 className="font-serif text-3xl md:text-4xl text-burgundy">Lo más vendido</h2>
          </div>
          <Link to="/catalogo" className="text-sm text-burgundy/80 hover:text-gold transition-colors border-b border-gold/40 pb-1">
            Ver todo el catálogo
          </Link>
        </div>
        
        {isLoadingBest ? (
          <div className="py-20 text-center flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-gold mb-4" />
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>

    <section className="bg-cream py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-gold mb-2">Recién llegados</p>
            <h2 className="font-serif text-3xl md:text-4xl text-burgundy">Últimos productos llegados</h2>
          </div>
          <Link to="/catalogo" className="text-sm text-burgundy/80 hover:text-gold transition-colors border-b border-gold/40 pb-1">
            Ver todo el catálogo
          </Link>
        </div>

        {isLoadingLatest ? (
          <div className="py-20 text-center flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-gold mb-4" />
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {latest.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
    </>
  );
}
