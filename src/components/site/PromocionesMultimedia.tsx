import { API_URL } from "@/config";
import { useEffect, useState } from "react";
import { Tag, Film, Sparkles, MessageCircle } from "lucide-react";
import { formatCOP } from "@/lib/products";
import { openWhatsApp } from "@/lib/whatsapp";

interface PromoItem {
  id: string;
  titulo: string;
  descripcion: string;
  tipo: "imagen" | "video";
  formato?: "vertical" | "horizontal";
  media_url: string;
  url_externa?: string;
  etiqueta: string;
  precio_oferta?: number | null;
  precio_regular?: number | null;
  orden: number;
}

export function PromocionesMultimedia() {
  const [promos, setPromos] = useState<PromoItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}?action=promociones`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success" && Array.isArray(data.data)) {
          setPromos(data.data);
        }
      })
      .catch(() => {
        setPromos([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading || promos.length === 0) {
    return null;
  }

  // Convertir URL de YouTube a embed si aplica
  const getEmbedUrl = (url?: string) => {
    if (!url) return "";
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? `https://www.youtube.com/embed/${match[2]}?rel=0` : url;
  };

  const mainItem = promos[0];
  const sideItems = promos.slice(1, 3);
  const extraItems = promos.slice(3);

  // Renderizador de multimedia (Video o Imagen)
  const renderMedia = (item: PromoItem) => {
    const isVideo = item.tipo === "video";
    const youtubeEmbed = isVideo && item.url_externa?.includes("youtube") ? getEmbedUrl(item.url_externa) : null;

    if (isVideo) {
      if (youtubeEmbed) {
        return (
          <iframe
            src={youtubeEmbed}
            title={item.titulo}
            className="w-full h-full border-0 absolute inset-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        );
      }
      if (item.media_url) {
        return (
          <video
            src={item.media_url}
            controls
            playsInline
            className="w-full h-full object-cover absolute inset-0"
          />
        );
      }
      return (
        <div className="w-full h-full absolute inset-0 flex flex-col items-center justify-center bg-burgundy/10 text-burgundy gap-2">
          <Film className="w-12 h-12 text-gold" />
          <span className="text-xs font-medium">Video promocional</span>
        </div>
      );
    }

    // Si es imagen
    if (item.media_url) {
      return (
        <img
          src={item.media_url}
          alt={item.titulo}
          className="w-full h-full object-cover absolute inset-0 transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
      );
    }

    return (
      <div className="w-full h-full absolute inset-0 flex flex-col items-center justify-center bg-parchment text-burgundy">
        <Sparkles className="w-10 h-10 text-gold mb-2" />
        <span className="text-xs font-serif">Artículos Religiosos Getsemaní</span>
      </div>
    );
  };

  return (
    <section className="bg-cream/60 py-10 sm:py-20 border-t border-gold/20">
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-gold tracking-[0.35em] text-xs uppercase mb-2">Conoce nuestra tienda</p>
          <h2 className="font-serif text-3xl md:text-4xl text-burgundy">Ofertas, Novedades y Videos del Negocio</h2>
          <p className="mt-3 text-sm text-burgundy/70 leading-relaxed">
            Mira de cerca nuestra imaginería, artículos en descuento y conoce el espacio de oración y devoción que tenemos preparado para ti en Neiva.
          </p>
        </div>

        {/* CASO A: Único video principal (Horizontal y centrado en pantalla ancha) */}
        {sideItems.length === 0 ? (
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col bg-ivory rounded-3xl overflow-hidden border border-gold/40 shadow-card-warm transition-all hover:shadow-warm">
              {/* Contenedor multimedia horizontal 16:9 sin etiquetas sobre el video */}
              <div className="relative w-full aspect-video bg-black/15 overflow-hidden">
                {renderMedia(mainItem)}
              </div>

              {/* Pie de información */}
              <div className="p-6 md:p-8 flex flex-col justify-between bg-ivory">
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl text-burgundy leading-snug">{mainItem.titulo}</h3>
                  {mainItem.descripcion && (
                    <p className="mt-3 text-sm md:text-base text-burgundy/75 leading-relaxed">
                      {mainItem.descripcion}
                    </p>
                  )}
                </div>

                {/* La barra inferior solo se muestra si NO es un video y tiene oferta/precio */}
                {mainItem.tipo !== "video" && (mainItem.precio_oferta || mainItem.tipo === "imagen") && (
                  <div className="mt-6 pt-5 border-t border-gold/15 flex items-center justify-between gap-3">
                    <div>
                      {mainItem.precio_oferta ? (
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl md:text-2xl font-bold text-burgundy font-serif">
                            {formatCOP(mainItem.precio_oferta)}
                          </span>
                          {mainItem.precio_regular && (
                            <span className="text-xs md:text-sm text-muted-foreground line-through">
                              {formatCOP(mainItem.precio_regular)}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs tracking-wider uppercase text-gold font-semibold">
                          Promoción Especial
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openWhatsApp(
                          `¡Hola Getsemaní! Vi en la página la promoción: "${mainItem.titulo}". ¿Me podrían dar más información?`
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-cream border border-gold/40 hover:bg-gradient-gold hover:text-burgundy px-5 py-2.5 text-xs md:text-sm font-medium text-burgundy transition shadow-xs"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-600" /> Consultar por WhatsApp
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* CASO B: Con elementos laterales (Video principal horizontal a la izquierda + elementos al lado) */
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* 1. VIDEO PRINCIPAL HORIZONTAL (7 columnas en escritorio) */}
            <div className="lg:col-span-7 flex flex-col bg-ivory rounded-3xl overflow-hidden border border-gold/40 shadow-card-warm transition-all hover:shadow-warm">
              <div className="relative w-full aspect-video bg-black/15 overflow-hidden">
                {renderMedia(mainItem)}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between bg-ivory">
                <div>
                  <h3 className="font-serif text-2xl text-burgundy leading-snug">{mainItem.titulo}</h3>
                  {mainItem.descripcion && (
                    <p className="mt-2 text-sm text-burgundy/75 leading-relaxed">
                      {mainItem.descripcion}
                    </p>
                  )}
                </div>

                {/* Solo para promociones/imágenes, no para videos */}
                {mainItem.tipo !== "video" && (mainItem.precio_oferta || mainItem.tipo === "imagen") && (
                  <div className="mt-5 pt-4 border-t border-gold/15 flex items-center justify-between gap-3">
                    <div>
                      {mainItem.precio_oferta ? (
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-bold text-burgundy font-serif">
                            {formatCOP(mainItem.precio_oferta)}
                          </span>
                          {mainItem.precio_regular && (
                            <span className="text-xs text-muted-foreground line-through">
                              {formatCOP(mainItem.precio_regular)}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs tracking-wider uppercase text-gold font-semibold">
                          Promoción Especial
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openWhatsApp(
                          `¡Hola Getsemaní! Vi en la página: "${mainItem.titulo}". ¿Me podrían dar más información?`
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-cream border border-gold/40 hover:bg-gradient-gold hover:text-burgundy px-4 py-2 text-xs font-medium text-burgundy transition shadow-xs"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-600" /> Consultar
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* 2. LOS CONTENIDOS LATERALES (5 columnas en escritorio) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              {sideItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-ivory rounded-3xl overflow-hidden border border-gold/30 shadow-card-warm transition-all hover:shadow-warm flex flex-col sm:flex-row flex-1"
                >
                  <div className="relative sm:w-[45%] aspect-video sm:aspect-auto min-h-[160px] bg-black/10 overflow-hidden shrink-0">
                    {renderMedia(item)}

                    {item.tipo !== "video" && item.etiqueta && item.etiqueta !== "Video Principal" && (
                      <div className="absolute top-3 left-3 z-10 bg-burgundy/90 text-gold border border-gold/40 px-3 py-1 rounded-full text-xs font-semibold shadow flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        <span>{item.etiqueta}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-lg text-burgundy leading-snug">{item.titulo}</h3>
                      {item.descripcion && (
                        <p className="mt-1.5 text-xs text-burgundy/75 leading-relaxed line-clamp-3">
                          {item.descripcion}
                        </p>
                      )}
                    </div>

                    {item.tipo !== "video" && (item.precio_oferta || item.tipo === "imagen") && (
                      <div className="mt-3 pt-3 border-t border-gold/15 flex items-center justify-between gap-2">
                        <div>
                          {item.precio_oferta ? (
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-base font-bold text-burgundy font-serif">
                                {formatCOP(item.precio_oferta)}
                              </span>
                              {item.precio_regular && (
                                <span className="text-[11px] text-muted-foreground line-through">
                                  {formatCOP(item.precio_regular)}
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="text-[11px] tracking-wider uppercase text-gold font-medium">
                              Oferta Especial
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            openWhatsApp(
                              `¡Hola Getsemaní! Vi en la página: "${item.titulo}". ¿Me podrían dar más información?`
                            )
                          }
                          className="inline-flex items-center gap-1 rounded-full bg-cream border border-gold/40 hover:bg-gradient-gold hover:text-burgundy px-3 py-1 text-xs font-medium text-burgundy transition shadow-xs"
                        >
                          <MessageCircle className="w-3 h-3 text-emerald-600" /> Consultar
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Si existen promociones adicionales (> 3 elementos), se muestran abajo en cuadrícula */}
        {extraItems.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {extraItems.map((item) => (
              <div
                key={item.id}
                className="bg-ivory rounded-2xl overflow-hidden border border-gold/30 shadow-card-warm flex flex-col transition-all hover:shadow-warm"
              >
                <div className="relative aspect-video w-full bg-black/10 overflow-hidden">
                  {renderMedia(item)}
                  {item.tipo !== "video" && item.etiqueta && item.etiqueta !== "Video Principal" && (
                    <div className="absolute top-3 left-3 z-10 bg-burgundy/90 text-gold border border-gold/40 px-3 py-1 rounded-full text-xs font-semibold shadow flex items-center gap-1.5">
                      <Tag className="w-3 h-3" />
                      <span>{item.etiqueta}</span>
                    </div>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl text-burgundy leading-snug">{item.titulo}</h3>
                    {item.descripcion && (
                      <p className="mt-2 text-xs md:text-sm text-burgundy/75 leading-relaxed">
                        {item.descripcion}
                      </p>
                    )}
                  </div>

                  {item.tipo !== "video" && (item.precio_oferta || item.tipo === "imagen") && (
                    <div className="mt-4 pt-3 border-t border-gold/15 flex items-center justify-between gap-3">
                      <div>
                        {item.precio_oferta ? (
                          <div className="flex items-baseline gap-2">
                            <span className="text-lg font-bold text-burgundy font-serif">
                              {formatCOP(item.precio_oferta)}
                            </span>
                            {item.precio_regular && (
                              <span className="text-xs text-muted-foreground line-through">
                                {formatCOP(item.precio_regular)}
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs tracking-wider uppercase text-gold font-medium">
                            Oferta Especial
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          openWhatsApp(
                            `¡Hola Getsemaní! Vi en la página: "${item.titulo}". ¿Me podrían dar más información?`
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-full bg-cream border border-gold/40 hover:bg-gradient-gold hover:text-burgundy px-3.5 py-1.5 text-xs font-medium text-burgundy transition shadow-xs"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-600" /> Consultar
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
