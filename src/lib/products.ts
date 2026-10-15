import { API_URL } from '@/config';
import { useQuery } from "@tanstack/react-query";

export type Category = string;

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  category: Category;
  categoryName: string;
  material: string;
  image: string;
  imagen_frontal?: string;
  imagen_trasera?: string | null;
  images: string[];
  shortDescription: string;
  description: string;
  stock: number;
  featured?: boolean;
}

export const formatCOP = (n: number) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);

// Función utilitaria para convertir texto a slug amigable para URL
export function toSlug(text: string): string {
  if (!text) return "";
  return text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remover tildes y diacríticos
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // remover caracteres especiales
    .replace(/[\s_]+/g, "-") // convertir espacios a guiones
    .replace(/-+/g, "-") // evitar guiones repetidos
    .replace(/^-+|-+$/g, ""); // recortar guiones en los extremos
}

// Función para obtener productos desde la API
export const fetchProducts = async (sort?: string): Promise<Product[]> => {
  try {
    const url = sort ? `${API_URL}?action=productos&sort=${sort}` : `${API_URL}?action=productos`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Error en la red");
    const json = await res.json();
    if (json.status !== "success") throw new Error(json.mensaje || "Error al obtener productos");
    return json.data.map((p: any) => {
      const name = p.name || p.nombre || "";
      const slug = toSlug(name) || String(p.id);
      return {
        ...p,
        name,
        slug,
        material: p.material || "General",
        images: Array.isArray(p.images) && p.images.length > 0 ? p.images : (p.image ? [p.image] : [])
      };
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

// Hook de React Query para los productos con soporte de ordenamiento
export const useProducts = (sort?: string) => {
  return useQuery({
    queryKey: ["products", sort || "todos"],
    queryFn: () => fetchProducts(sort),
    staleTime: 1000 * 60 * 5, // 5 minutos de caché
  });
};

// Derivar materiales únicos a partir de los productos
export const getMaterials = (products: Product[]) => {
  const mats = products.map((p) => p.material || "General").filter(Boolean);
  return Array.from(new Set(mats));
};

// Derivar categorías únicas a partir de los productos
export const getCategories = (products: Product[]) => {
  const catsMap = new Map<string, { id: string; name: string }>();
  products.forEach(p => {
    if (!catsMap.has(p.category)) {
      catsMap.set(p.category, { id: p.category, name: p.categoryName || p.category });
    }
  });
  return Array.from(catsMap.values());
};

// Obtener un producto por Slug amigable o por ID
export const getProduct = (products: Product[], idOrSlug: string): Product | undefined => {
  if (!idOrSlug) return undefined;
  const decoded = decodeURIComponent(String(idOrSlug)).trim().toLowerCase();
  // 1. Coincidencia por slug amigable
  const bySlug = products.find((p) => (p.slug && p.slug.toLowerCase() === decoded) || toSlug(p.name) === decoded);
  if (bySlug) return bySlug;
  // 2. Coincidencia por ID numérico (compatibilidad hacia atrás)
  const byId = products.find((p) => String(p.id) === decoded);
  if (byId) return byId;
  // 3. Coincidencia si el slug contiene el id al inicio
  const byPrefix = products.find((p) => decoded.startsWith(`${p.id}-`));
  if (byPrefix) return byPrefix;
  return undefined;
};

// Obtener relacionados
export const getRelated = (products: Product[], idOrSlug: string, category: Category) => {
  const current = getProduct(products, idOrSlug);
  const currentId = current ? String(current.id) : String(idOrSlug);
  return products.filter((p) => String(p.id) !== currentId && p.category === category).slice(0, 4);
};

// Interface y Fetch para los Banners dinámicos del CMS
export interface Banner {
  id: string;
  image: string;
  title: string;
  description: string;
  show_overlay?: boolean;
  show_button?: boolean;
}

export const fetchBanners = async (): Promise<Banner[]> => {
  try {
    const res = await fetch(`${API_URL}?action=banners`);
    if (!res.ok) throw new Error("Error en la red");
    const json = await res.json();
    if (json.status !== "success") throw new Error(json.mensaje || "Error al obtener banners");
    return json.data;
  } catch (error) {
    console.error("Error fetching banners:", error);
    return [];
  }
};

export const useBanners = () => {
  return useQuery({
    queryKey: ["banners"],
    queryFn: fetchBanners,
    staleTime: 1000 * 60 * 2,
  });
};
