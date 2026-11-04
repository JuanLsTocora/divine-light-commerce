import { createFileRoute, Link } from "@tanstack/react-router";
import { 
  ChevronLeft, 
  ChevronRight, 
  Loader2, 
  ArrowRight
} from "lucide-react";
import { useEffect, useState } from "react";
import hero from "@/assets/hero.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import { useProducts, useBanners } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { PromocionesMultimedia } from "@/components/site/PromocionesMultimedia";
import { SobreNosotros } from "@/components/site/SobreNosotros";
import { PreguntasFrecuentes } from "@/components/site/PreguntasFrecuentes";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";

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
    description: "Artículos religiosos seleccionados con esmero, para acompañar cada oración y bendecir cada hogar.",
    show_overlay: true,
    show_button: true
  },
  { 
    src: hero2, 
    alt: "Altar iluminado con luz dorada y artículos religiosos", 
    title: "Encuentra la Paz en tu Hogar", 
    description: "Objetos sagrados para fortalecer tu fe en el día a día.",
    show_overlay: true,
    show_button: true
  },
  { 
    src: hero3, 
    alt: "Cáliz dorado junto a una Biblia", 
    title: "Tradición y Devoción Viva", 
    description: "La mejor selección de imaginería y arte sacro para tu familia.",
    show_overlay: true,
    show_button: true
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
        alt: b.title || "Banner Artículos Religiosos Getsemaní",
        title: b.title || "",
        description: b.description || "",
        show_overlay: !!b.show_overlay,
        show_button: b.show_button !== false
      }))
    : defaultSlides;

  // Rotación automática del carrusel cada 6 segundos
  useEffect(() => {
    if (slides.length <= 1) return;
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);

  const go = (n: number) => setI((p) => (p + n + slides.length) % slides.length);

  const bestSellers = bestSellersData.slice(0, 4);
  const latest = latestData.slice(0, 4);
  const currentSlide = slides[i] || slides[0] || defaultSlides[0];

  const hasText = !!(currentSlide.title || currentSlide.description);

  return (
    <>
    {/* ========================================================
        CARRUSEL PANORÁMICO LIMPIO (Sin cápsula ni cinta inferior)
       ======================================================== */}
    <section 
      className="relative w-full h-[220px] xs:h-[270px] sm:h-[380px] md:h-[460px] lg:h-[540px] overflow-hidden bg-black select-none group"
    >
      {/* Fondo con transición suave de imágenes panorámicas */}
      <div className="absolute inset-0">
        {slides.map((s, idx) => (
          <img
            key={s.src + idx}
            src={s.src}
            alt={idx === i ? s.alt : ""}
            width={1920}
            height={700}
            loading={idx === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
              idx === i ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
            }`}
          />
        ))}

        {/* Desvanecido sutil solo si el banner tiene texto overlay configurado */}
        {currentSlide.show_overlay && (
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
        )}
      </div>

      {/* Contenido de texto superior/centro (solo si el banner tiene título o descripción en BD) */}
      {hasText && (
        <div className="relative z-10 mx-auto w-full max-w-7xl h-full px-3 sm:px-6 flex items-center">
          <div className="max-w-xl bg-black/45 backdrop-blur-sm p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border border-white/15 shadow-2xl transition-all duration-500">
            {currentSlide.title && (
              <h1 className="font-serif text-lg sm:text-3xl md:text-5xl leading-tight text-ivory drop-shadow-md">
                {currentSlide.title}
              </h1>
            )}
            {currentSlide.description && (
              <p className="mt-2 sm:mt-3 max-w-md text-ivory/90 text-xs sm:text-sm md:text-base leading-relaxed drop-shadow line-clamp-2 sm:line-clamp-none">
                {currentSlide.description}
              </p>
            )}
            {currentSlide.show_button !== false && (
              <div className="mt-3 sm:mt-6">
                <Link
                  to="/catalogo"
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-4 py-2 sm:px-6 sm:py-2.5 rounded-full bg-gradient-gold text-burgundy font-semibold text-xs sm:text-sm shadow-warm hover:scale-105 transition-transform"
                >
                  <span>Explorar Catálogo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Flechas laterales flotantes de navegación */}
      {slides.length > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            aria-label="Anterior"
            className="flex absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-11 sm:h-11 rounded-full border border-gold/40 text-ivory hover:bg-gold hover:text-burgundy transition items-center justify-center backdrop-blur-md bg-black/40 opacity-70 group-hover:opacity-100 hover:scale-110 shadow-lg cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Siguiente"
            className="flex absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-11 sm:h-11 rounded-full border border-gold/40 text-ivory hover:bg-gold hover:text-burgundy transition items-center justify-center backdrop-blur-md bg-black/40 opacity-70 group-hover:opacity-100 hover:scale-110 shadow-lg cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" />
          </button>
        </>
      )}
    </section>

    {/* ========================================================
        SECCIÓN: LO MÁS VENDIDO
       ======================================================== */}
    <section className="bg-parchment py-8 sm:py-16">
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        <RevealOnScroll direction="up">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-gold mb-2">Los favoritos de devoción</p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-burgundy">Lo más vendido</h2>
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
          <div className="grid grid-cols-2 gap-3 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
        </RevealOnScroll>
      </div>
    </section>

    {/* ========================================================
        SECCIÓN: ÚLTIMOS PRODUCTOS LLEGADOS
       ======================================================== */}
    <section className="bg-cream py-8 sm:py-16">
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        <RevealOnScroll direction="up">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-gold mb-2">Recién llegados a tienda</p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-burgundy">Últimos productos llegados</h2>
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
          <div className="grid grid-cols-2 gap-3 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {latest.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
        </RevealOnScroll>
      </div>
    </section>
    
    <PromocionesMultimedia />
    
    <SobreNosotros />

    <RevealOnScroll direction="up">
      <PreguntasFrecuentes />
    </RevealOnScroll>
    </>
  );
}
