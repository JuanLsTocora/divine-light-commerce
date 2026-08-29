import { API_URL } from '@/config';
import { useQuery } from "@tanstack/react-query";

export type Category = string;

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  categoryName: string;
  material: string;
  image: string;
  shortDescription: string;
  description: string;
  stock: number;
  featured?: boolean;
}

export const formatCOP = (n: number) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);

// Función para obtener productos desde el servidor local (XAMPP)
export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const res = await fetch(`${API_URL}?action=productos`);
    if (!res.ok) throw new Error("Error en la red");
    const json = await res.json();
    if (json.status !== "success") throw new Error(json.mensaje || "Error al obtener productos");
    return json.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

// Hook de React Query para los productos
export const useProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 1000 * 60 * 5, // 5 minutos de caché
  });
};

// Derivar materiales únicos a partir de los productos
export const getMaterials = (products: Product[]) => {
  return Array.from(new Set(products.map((p) => p.material)));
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

// Obtener un producto
export const getProduct = (products: Product[], id: string) => products.find((p) => String(p.id) === String(id));

// Obtener relacionados
export const getRelated = (products: Product[], id: string, category: Category) =>
  products.filter((p) => String(p.id) !== String(id) && p.category === category).slice(0, 4);



export interface Banner {
  id: string;
  image: string;
  title: string;
  description: string;
}

export const fetchBanners = async (): Promise<Banner[]> => {
  try {
    const res = await fetch(`?action=banners`);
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
    staleTime: 1000 * 60 * 5, // 5 minutos de cachÃ©
  });
};
