import { useStoreConfig } from "@/lib/storeConfig";
import { API_URL } from "@/config";
import { Ornament } from "./Ornament";
import { RevealOnScroll } from "./RevealOnScroll";
import { Heart, Compass, Sparkles, MapPin, ShieldCheck, Flame, Church } from "lucide-react";
import defaultStoreImg from "@/assets/hero-2.jpg";

export function SobreNosotros() {
  const { data: config } = useStoreConfig();

  const titulo = config?.sobre_nosotros_titulo || "Nuestra Historia y Devoción";
  const texto = config?.sobre_nosotros_texto || "En Artículos Religiosos Getsemaní nos dedicamos con amor y fe a proveer artículos sagrados de alta calidad para acompañar la oración y devoción de las familias en Neiva y toda la región.";
  const mision = config?.sobre_nosotros_mision || "Llevar la luz de la fe y la espiritualidad a cada hogar a través de novenas, libros, imágenes y artículos religiosos cuidadosamente seleccionados.";
  const vision = config?.sobre_nosotros_vision || "Ser el referente de confianza y cercanía espiritual en el Huila, distinguiéndonos por la calidez y el respeto a las tradiciones sagradas.";

  const getPublicImgUrl = (imgPath?: string | null) => {
    if (!imgPath) return defaultStoreImg;
    if (imgPath.startsWith("http://") || imgPath.startsWith("https://")) return imgPath;
    const cleanPath = imgPath.replace(/^\/+/, "");
    const baseApi = API_URL.replace(/api_tienda\.php.*$/, "");
    return `${baseApi}${cleanPath}`;
  };

  const imagenNegocio = getPublicImgUrl(config?.sobre_nosotros_imagen);

  return (
    <section id="sobre-nosotros" className="py-12 sm:py-20 bg-gradient-to-b from-[#fbf8f2] via-[#f7f2e9] to-[#f2ece0] border-t border-gold/30 relative overflow-hidden">
      {/* Sutil resplandor sagrado de fondo */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-burgundy/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-3 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* COLUMNA IZQUIERDA: Cuadro grande para la foto del negocio */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <RevealOnScroll direction="left" duration={800}>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-gold/40 bg-white/60 p-2.5 transition-transform duration-500 hover:scale-[1.01]">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] sm:aspect-[3/4] lg:h-[540px] w-full group">
                  <img
                    src={imagenNegocio}
                    alt="Sede de Artículos Religiosos Getsemaní"
                    onError={(e) => { e.currentTarget.src = defaultStoreImg; }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Gradiente sutil y pie de foto */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-6 text-ivory">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-gold text-burgundy font-serif font-bold text-xs uppercase tracking-wider mb-2 w-fit shadow-md">
                      <Church className="w-3.5 h-3.5" />
                      <span>Nuestra Sede · Neiva</span>
                    </div>
                    <h4 className="font-serif text-xl sm:text-2xl font-bold text-ivory leading-tight drop-shadow-md">
                      Artículos Religiosos Getsemaní
                    </h4>
                    <p className="text-xs sm:text-sm text-ivory/90 font-sans mt-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span>Carrera 20A #50-66 · Álamos Norte</span>
                    </p>
                  </div>

                  {/* Sello decorativo en la esquina superior */}
                  <div className="absolute top-4 right-4 w-11 h-11 rounded-full bg-burgundy/85 backdrop-blur-md border border-gold/60 text-gold flex items-center justify-center shadow-lg">
                    <Sparkles className="w-5 h-5 text-gold" />
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* COLUMNA DERECHA: Textos institucionales al lado de la imagen */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <RevealOnScroll direction="right" duration={800}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/15 border border-gold/30 text-gold mb-3 text-xs tracking-[0.25em] uppercase font-bold w-fit">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Sobre Nosotros</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-burgundy tracking-tight leading-[1.15]">
                {titulo}
              </h2>

              <div className="my-5 flex items-center">
                <Ornament />
              </div>

              <p className="text-base sm:text-lg text-burgundy/90 leading-relaxed font-sans mb-8">
                {texto}
              </p>

              {/* Tarjetas de Misión y Visión al lado de la foto */}
              {(mision || vision) && (
                <div className="grid sm:grid-cols-2 gap-5 mb-8">
                  {mision && (
                    <div className="h-full bg-white/80 backdrop-blur-xs border border-gold/35 rounded-2xl p-6 shadow-warm hover:shadow-gold/20 transition-all hover:-translate-y-0.5">
                      <div className="w-10 h-10 rounded-xl bg-gradient-gold text-burgundy flex items-center justify-center mb-3 shadow-xs">
                        <Heart className="w-5 h-5" />
                      </div>
                      <h3 className="font-serif text-lg font-bold text-burgundy mb-2">Nuestra Misión</h3>
                      <p className="text-burgundy/80 leading-relaxed text-sm">
                        {mision}
                      </p>
                    </div>
                  )}

                  {vision && (
                    <div className="h-full bg-white/80 backdrop-blur-xs border border-gold/35 rounded-2xl p-6 shadow-warm hover:shadow-gold/20 transition-all hover:-translate-y-0.5">
                      <div className="w-10 h-10 rounded-xl bg-gradient-gold text-burgundy flex items-center justify-center mb-3 shadow-xs">
                        <Compass className="w-5 h-5" />
                      </div>
                      <h3 className="font-serif text-lg font-bold text-burgundy mb-2">Nuestra Visión</h3>
                      <p className="text-burgundy/80 leading-relaxed text-sm">
                        {vision}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Pilares de confianza y devoción */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-gold/25">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/50 border border-gold/20">
                  <div className="w-8 h-8 rounded-full bg-burgundy/10 text-gold flex items-center justify-center shrink-0">
                    <Flame className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-serif text-xs font-bold text-burgundy">Devoción Auténtica</h5>
                    <p className="text-[11px] text-muted-foreground leading-tight">Piezas sagradas seleccionadas</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/50 border border-gold/20">
                  <div className="w-8 h-8 rounded-full bg-burgundy/10 text-gold flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-serif text-xs font-bold text-burgundy">Atención Local</h5>
                    <p className="text-[11px] text-muted-foreground leading-tight">Envíos directos en Neiva</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/50 border border-gold/20">
                  <div className="w-8 h-8 rounded-full bg-burgundy/10 text-gold flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-serif text-xs font-bold text-burgundy">Tradición y Respeto</h5>
                    <p className="text-[11px] text-muted-foreground leading-tight">Cuidado en cada entrega</p>
                  </div>
                </div>
              </div>

            </RevealOnScroll>
          </div>

        </div>
      </div>
    </section>
  );
}
