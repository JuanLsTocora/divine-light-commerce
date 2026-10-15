import { API_URL } from "@/config";
import { useQuery } from "@tanstack/react-query";

export interface StoreConfig {
  nombre_tienda: string;
  direccion: string;
  barrio_ciudad: string;
  telefono: string;
  whatsapp: string;
  correo_tienda: string;
  correo_notificaciones: string;
  mapa_query: string;
  horario_semana: string;
  horario_sabado: string;
  horario_domingo: string;
  costo_envio_neiva: number;
  envio_gratis_minimo: number;
  sobre_nosotros_titulo: string;
  sobre_nosotros_texto: string;
  sobre_nosotros_mision: string;
  sobre_nosotros_vision: string;
  sobre_nosotros_imagen: string | null;
}

export const DEFAULT_STORE_CONFIG: StoreConfig = {
  nombre_tienda: "Artículos Religiosos Getsemaní",
  direccion: "Carrera 20A #50-66",
  barrio_ciudad: "Barrio Álamos Norte · Neiva, Huila",
  telefono: "+57 315 733 5368",
  whatsapp: "573157335368",
  correo_tienda: "getsemani.neiva@gmail.com",
  correo_notificaciones: "getsemani.neiva@gmail.com",
  mapa_query: "Carrera+20A+%2350-66,+Barrio+Alamos+Norte,+Neiva,+Huila,+Colombia",
  horario_semana: "8:00 a. m. – 7:00 p. m.",
  horario_sabado: "8:00 a. m. – 6:00 p. m.",
  horario_domingo: "Cerrado",
  costo_envio_neiva: 8000,
  envio_gratis_minimo: 250000,
  sobre_nosotros_titulo: "Nuestra Historia y Devoción",
  sobre_nosotros_texto: "En Artículos Religiosos Getsemaní nos dedicamos con amor y fe a proveer artículos sagrados de alta calidad para acompañar la oración y devoción de las familias en Neiva y toda la región.",
  sobre_nosotros_mision: "Llevar la luz de la fe y la espiritualidad a cada hogar a través de novenas, libros, imágenes y artículos religiosos cuidadosamente seleccionados.",
  sobre_nosotros_vision: "Ser el referente de confianza y cercanía espiritual en el Huila, distinguiéndonos por la calidez y el respeto a las tradiciones sagradas.",
  sobre_nosotros_imagen: null,
};

export const fetchStoreConfig = async (): Promise<StoreConfig> => {
  try {
    const res = await fetch(`${API_URL}?action=contacto`);
    if (!res.ok) throw new Error("Error en red al consultar configuración");
    const json = await res.json();
    if (json.status !== "success" || !json.data) {
      return DEFAULT_STORE_CONFIG;
    }
    const d = json.data;
    return {
      ...DEFAULT_STORE_CONFIG,
      ...d,
      costo_envio_neiva: Number(d.costo_envio_neiva) || DEFAULT_STORE_CONFIG.costo_envio_neiva,
      envio_gratis_minimo: Number(d.envio_gratis_minimo) || DEFAULT_STORE_CONFIG.envio_gratis_minimo,
      sobre_nosotros_titulo: d.sobre_nosotros_titulo || DEFAULT_STORE_CONFIG.sobre_nosotros_titulo,
      sobre_nosotros_texto: d.sobre_nosotros_texto || DEFAULT_STORE_CONFIG.sobre_nosotros_texto,
      sobre_nosotros_mision: d.sobre_nosotros_mision || DEFAULT_STORE_CONFIG.sobre_nosotros_mision,
      sobre_nosotros_vision: d.sobre_nosotros_vision || DEFAULT_STORE_CONFIG.sobre_nosotros_vision,
      sobre_nosotros_imagen: d.sobre_nosotros_imagen || null,
    };
  } catch (err) {
    console.warn("Usando configuración por defecto:", err);
    return DEFAULT_STORE_CONFIG;
  }
};

export const useStoreConfig = () => {
  return useQuery({
    queryKey: ["storeConfig"],
    queryFn: fetchStoreConfig,
    staleTime: 1000 * 60 * 5,
  });
};
