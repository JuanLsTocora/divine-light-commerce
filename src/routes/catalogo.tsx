import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { useProducts, formatCOP, getCategories, getMaterials, type Category } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { Ornament } from "@/components/site/Ornament";
import { BackHome } from "@/components/site/BackHome";
import { Loader2 } from "lucide-react";

const searchSchema = z.object({
  cat: z.string().optional(),
});

export const Route = createFileRoute("/catalogo")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Catálogo – Artículos Religiosos Getsemaní" },
      { name: "description", content: "Explora todo el catálogo de artículos religiosos: imágenes, rosarios, velas, biblias y piezas litúrgicas." },
    ],
  }),
  component: Catalogo,
});

function Catalogo() {
  const { cat } = Route.useSearch();
  const [category, setCategory] = useState<Category | "todos">((cat as Category) || "todos");
  const [material, setMaterial] = useState<string>("todos");
  const [maxPrice, setMaxPrice] = useState<number>(0);
  const [priceInitialized, setPriceInitialized] = useState(false);

  const { data: products = [], isLoading, isError } = useProducts();

  const categories = getCategories(products);
  const materials = getMaterials(products);

  // Calcular dinámicamente el precio más alto del catálogo
  const highestPrice = products.length > 0 ? Math.max(...products.map((p) => p.price)) : 100000;

  useEffect(() => {
    if (products.length > 0 && !priceInitialized) {
      setMaxPrice(highestPrice);
      setPriceInitialized(true);
    }
  }, [products, highestPrice, priceInitialized]);

  const currentMaxPrice = maxPrice > 0 ? maxPrice : highestPrice;

  const filtered = products.filter((p) =>
    (category === "todos" || p.category === category) &&
    (material === "todos" || p.material === material) &&
    p.price <= currentMaxPrice
  );

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center mb-12">
        <p className="text-gold tracking-[0.3em] text-xs uppercase mb-3">Catálogo</p>
        <h1 className="font-serif text-5xl text-burgundy">Nuestra Colección</h1>
        <div className="mt-6"><Ornament /></div>
      </div>

      <div className="grid lg:grid-cols-[260px_1fr] gap-10">
        <aside className="space-y-8">
          {/* Filtro por Categoría */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-card-warm">
            <h3 className="font-serif text-burgundy text-lg mb-4">Categoría</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => setCategory("todos")}
                  className={`w-full text-left py-1 transition ${category === "todos" ? "text-gold font-medium" : "text-burgundy/80 hover:text-gold"}`}
                >
                  Todas
                </button>
              </li>
              {categories.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => setCategory(c.id)}
                    className={`w-full text-left py-1 transition ${category === c.id ? "text-gold font-medium" : "text-burgundy/80 hover:text-gold"}`}
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Filtro por Material */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-card-warm">
            <h3 className="font-serif text-burgundy text-lg mb-4">Material</h3>
            <select
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              className="w-full h-10 px-3 rounded-md bg-cream border border-border text-sm focus:outline-none focus:border-gold text-burgundy"
            >
              <option value="todos">Todos los materiales</option>
              {materials.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          {/* Filtro por Precio Máximo Dinámico */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-card-warm">
            <h3 className="font-serif text-burgundy text-lg mb-2">Precio máximo</h3>
            <div className="flex justify-between text-xs text-muted-foreground mb-3">
              <span>$ 0</span>
              <span>{formatCOP(highestPrice)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={highestPrice}
              step={highestPrice > 100000 ? 5000 : 1000}
              value={currentMaxPrice}
              onChange={(e) => setMaxPrice(+e.target.value)}
              className="w-full accent-[var(--gold)] cursor-pointer"
            />
            <div className="text-sm text-burgundy mt-2 font-medium">
              Hasta {formatCOP(currentMaxPrice)}
            </div>
          </div>
        </aside>

        {/* Listado de Productos */}
        <section>
          {isLoading ? (
            <div className="py-20 text-center text-muted-foreground flex flex-col items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-gold mb-4" />
              <p>Cargando catálogo...</p>
            </div>
          ) : isError ? (
            <div className="py-20 text-center text-destructive">
              Error al cargar los productos. Por favor intenta más tarde.
            </div>
          ) : (
            <>
              <p className="text-sm text-muted-foreground mb-6 font-medium">{filtered.length} productos encontrados</p>
              {filtered.length === 0 ? (
                <div className="py-20 text-center text-muted-foreground bg-card rounded-lg border border-dashed p-8">
                  No hay productos que coincidan con estos filtros.
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {filtered.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    <BackHome />
    </div>
  );
}
