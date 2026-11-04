import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { useProducts, formatCOP, getCategories, getMaterials, type Category } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { Ornament } from "@/components/site/Ornament";
import { BackHome } from "@/components/site/BackHome";
import { Loader2, Search, X, SlidersHorizontal, ArrowUpDown, ChevronDown } from "lucide-react";

const searchSchema = z.object({
  cat: z.string().optional(),
  q: z.string().optional(),
  sort: z.string().optional(),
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
  const { cat, q: queryParam, sort: sortParam } = Route.useSearch();
  const [category, setCategory] = useState<Category | "todos">((cat as Category) || "todos");
  const [material, setMaterial] = useState<string>("todos");
  const [maxPrice, setMaxPrice] = useState<number>(0);
  const [priceInitialized, setPriceInitialized] = useState(false);
  const [searchTerm, setSearchTerm] = useState<string>(queryParam || "");
  const [sortBy, setSortBy] = useState<string>(sortParam || "destacados");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (cat) {
      setCategory(cat as Category);
    } else {
      setCategory("todos");
    }
  }, [cat]);

  useEffect(() => {
    if (queryParam !== undefined) {
      setSearchTerm(queryParam);
    }
  }, [queryParam]);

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

  // Filtrado múltiple (categoría, material, precio y búsqueda por texto)
  const qClean = searchTerm.trim().toLowerCase();

  const filtered = products.filter((p) => {
    const matchesCategory = category === "todos" || p.category === category;
    const matchesMaterial = material === "todos" || p.material === material;
    const matchesPrice = p.price <= currentMaxPrice;
    const matchesSearch =
      !qClean ||
      p.name.toLowerCase().includes(qClean) ||
      (p.shortDescription && p.shortDescription.toLowerCase().includes(qClean)) ||
      (p.description && p.description.toLowerCase().includes(qClean)) ||
      (p.material && p.material.toLowerCase().includes(qClean)) ||
      (p.category && p.category.toLowerCase().includes(qClean));

    return matchesCategory && matchesMaterial && matchesPrice && matchesSearch;
  });

  // Ordenamiento dinámico
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "precio_asc") return a.price - b.price;
    if (sortBy === "precio_desc") return b.price - a.price;
    if (sortBy === "nombre_asc") return a.name.localeCompare(b.name, "es");
    if (sortBy === "nombre_desc") return b.name.localeCompare(a.name, "es");
    return 0; // Orden 'destacados' por defecto
  });

  const clearAllFilters = () => {
    setCategory("todos");
    setMaterial("todos");
    setMaxPrice(highestPrice);
    setSearchTerm("");
    setSortBy("destacados");
  };

  const hasActiveFilters =
    category !== "todos" ||
    material !== "todos" ||
    searchTerm.trim() !== "" ||
    (priceInitialized && maxPrice < highestPrice) ||
    sortBy !== "destacados";

  return (
    <div className="mx-auto max-w-7xl px-3 sm:px-6 py-8 sm:py-16">
      <div className="text-center mb-12">
        <p className="text-gold tracking-[0.3em] text-xs uppercase mb-3">Catálogo</p>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-burgundy">Nuestra Colección</h1>
        <div className="mt-6"><Ornament /></div>
      </div>

      <div className="grid lg:grid-cols-[260px_1fr] gap-6 lg:gap-10">
        <div>
          {/* Botón de acordeón para móviles */}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className="lg:hidden w-full mb-4 py-2.5 px-4 rounded-xl bg-card border border-gold/40 text-burgundy font-medium text-xs sm:text-sm flex items-center justify-between shadow-card-warm cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-gold" />
              <span>Filtros y Categorías {hasActiveFilters ? "(Filtros Activos)" : ""}</span>
            </span>
            <ChevronDown className={`w-4 h-4 text-gold transition-transform ${mobileFiltersOpen ? "rotate-180" : ""}`} />
          </button>

          <aside className={`space-y-6 ${mobileFiltersOpen ? "block" : "hidden lg:block"}`}>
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

          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="w-full py-2.5 rounded-lg border border-gold/40 text-burgundy text-xs font-semibold hover:bg-cream transition-colors text-center"
            >
              Limpiar todos los filtros
            </button>
          )}
        </aside>
        </div>

        {/* Listado de Productos con Barra de Búsqueda y Ordenamiento */}
        <section>
          {/* Barra Superior de Controles */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between bg-card border border-border p-4 rounded-xl shadow-card-warm">
            {/* Input de Búsqueda por Texto */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gold absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar imágenes, rosarios, novenas, cirios..."
                className="w-full pl-10 pr-9 py-2 rounded-lg bg-cream border border-border text-sm text-burgundy placeholder:text-burgundy/40 focus:outline-none focus:border-gold transition-colors"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-burgundy/50 hover:text-burgundy"
                  aria-label="Borrar búsqueda"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Selector de Ordenamiento */}
            <div className="flex items-center gap-2 shrink-0">
              <ArrowUpDown className="w-4 h-4 text-gold shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-9 px-3 rounded-lg bg-cream border border-border text-xs sm:text-sm text-burgundy font-medium focus:outline-none focus:border-gold"
              >
                <option value="destacados">Destacados</option>
                <option value="precio_asc">Precio: Menor a Mayor</option>
                <option value="precio_desc">Precio: Mayor a Menor</option>
                <option value="nombre_asc">Nombre: A – Z</option>
                <option value="nombre_desc">Nombre: Z – A</option>
              </select>
            </div>
          </div>

          {/* Píldoras de Filtros Activos */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 mb-6 text-xs">
              <span className="text-muted-foreground font-medium mr-1">Filtros activos:</span>
              {searchTerm && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream border border-gold/40 text-burgundy font-medium">
                  Búsqueda: "{searchTerm}"
                  <button onClick={() => setSearchTerm("")} className="hover:text-gold"><X className="w-3 h-3" /></button>
                </span>
              )}
              {category !== "todos" && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream border border-gold/40 text-burgundy font-medium capitalize">
                  {categories.find((c) => c.id === category)?.name || category}
                  <button onClick={() => setCategory("todos")} className="hover:text-gold"><X className="w-3 h-3" /></button>
                </span>
              )}
              {material !== "todos" && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream border border-gold/40 text-burgundy font-medium">
                  {material}
                  <button onClick={() => setMaterial("todos")} className="hover:text-gold"><X className="w-3 h-3" /></button>
                </span>
              )}
              {priceInitialized && maxPrice < highestPrice && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream border border-gold/40 text-burgundy font-medium">
                  Hasta {formatCOP(currentMaxPrice)}
                  <button onClick={() => setMaxPrice(highestPrice)} className="hover:text-gold"><X className="w-3 h-3" /></button>
                </span>
              )}
              <button
                onClick={clearAllFilters}
                className="text-gold underline hover:text-burgundy font-medium ml-1"
              >
                Limpiar todo
              </button>
            </div>
          )}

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
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-muted-foreground font-medium">
                  Mostrando {sorted.length} de {products.length} productos
                </p>
              </div>

              {sorted.length === 0 ? (
                <div className="py-20 text-center text-muted-foreground bg-card rounded-2xl border border-dashed border-gold/40 p-10 shadow-card-warm">
                  <Search className="w-10 h-10 text-gold/50 mx-auto mb-3" />
                  <h3 className="font-serif text-xl text-burgundy mb-2">No se encontraron productos</h3>
                  <p className="text-sm text-burgundy/70 max-w-md mx-auto mb-6">
                    No encontramos ningún artículo que coincida con tus criterios actuales de búsqueda y filtros.
                  </p>
                  <button
                    onClick={clearAllFilters}
                    className="px-6 py-2.5 rounded-full bg-gradient-gold text-burgundy font-medium text-sm shadow-warm hover:scale-105 transition-transform"
                  >
                    Restablecer filtros
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {sorted.map((p) => (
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
