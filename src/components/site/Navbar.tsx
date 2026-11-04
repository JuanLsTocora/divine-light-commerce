import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { 
  ShoppingCart, 
  Menu, 
  X, 
  ChevronDown, 
  Search, 
  ArrowRight
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useCart } from "@/lib/cart";
import { useProducts, getCategories, formatCOP } from "@/lib/products";
import defaultProductImg from "@/assets/default-product.png";

export function Navbar() {
  const { count, isBouncing } = useCart();
  const { data: products = [] } = useProducts();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const navigate = useNavigate();

  const [open, setOpen] = useState(false); // Menú móvil
  const [dropdownOpen, setDropdownOpen] = useState(false); // Dropdown categorías desktop
  const [mobileCatOpen, setMobileCatOpen] = useState(false); // Acordeón categorías móvil

  // Estado para esconder suavemente la barra de categorías al bajar y reaparecer al subir
  const [showCategoriesBar, setShowCategoriesBar] = useState(true);
  const scrollTicking = useRef(false);

  // Estado del Buscador Integrado
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const rawCats = getCategories(products);
  const categories = rawCats.length > 0 ? rawCats : [
    { id: "libros", name: "Libros" },
    { id: "cristos", name: "Cristos" },
    { id: "manillas", name: "Manillas" },
    { id: "novenas", name: "Novenas" },
  ];

  // Detección de scroll precisa y suave: sin saltos, sin solapamientos, con umbral anti-jitter
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (scrollTicking.current) return;
      scrollTicking.current = true;

      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;

        // Si está en el tope (primeros 60px), siempre mantener visible
        if (currentScrollY <= 60) {
          setShowCategoriesBar(true);
          lastScrollY = currentScrollY;
          scrollTicking.current = false;
          return;
        }

        const delta = currentScrollY - lastScrollY;

        // Si el usuario tiene el cursor sobre el dropdown de categorías, no ocultar la barra
        if (dropdownRef.current?.matches(':hover')) {
          lastScrollY = currentScrollY;
          scrollTicking.current = false;
          return;
        }

        // Umbral de 12px para evitar micro-movimientos de rueda o inercia
        if (Math.abs(delta) >= 12) {
          if (delta > 0) {
            // Bajando (scroll down) -> ocultar suavemente
            setShowCategoriesBar(false);
            setDropdownOpen(false);
          } else {
            // Subiendo (scroll up) -> mostrar suavemente
            setShowCategoriesBar(true);
          }
          lastScrollY = currentScrollY;
        }

        scrollTicking.current = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cerrar dropdowns al hacer click fuera
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Manejo fluido y robusto de hover para el dropdown sin parpadeos
  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 280);
  };

  // Al presionar Inicio en la página principal: desplazamiento suave hacia arriba y animación subiendo
  const handleInicioClick = (e: React.MouseEvent) => {
    if (currentPath === "/") {
      e.preventDefault();
      setOpen(false);
      setShowCategoriesBar(true);
      
      // 1. Desplazamiento suave al tope superior
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

      // 2. Disparar animación ascendente en el contenido para que se note claramente subiendo
      const mainEl = document.querySelector("main");
      if (mainEl) {
        mainEl.classList.remove("animate-page-enter");
        // Forzar reflujo del navegador para reiniciar la animación CSS
        void mainEl.offsetWidth;
        mainEl.classList.add("animate-page-enter");
      }
    } else {
      setOpen(false);
    }
  };

  // Al presionar Sobre Nosotros: desplazamiento suave a la sección
  const scrollToSobreNosotros = (e: React.MouseEvent) => {
    if (currentPath === "/") {
      e.preventDefault();
      setOpen(false);
      const el = document.getElementById("sobre-nosotros");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        el.classList.add("ring-2", "ring-gold/60", "transition-all", "duration-500");
        setTimeout(() => {
          el.classList.remove("ring-2", "ring-gold/60");
        }, 1600);
      }
    } else {
      setOpen(false);
    }
  };

  // Filtrado reactivo de sugerencias en vivo
  const qClean = searchQuery.trim().toLowerCase();
  const searchSuggestions = qClean
    ? products
        .filter((p) => {
          return (
            p.name.toLowerCase().includes(qClean) ||
            (p.category && p.category.toLowerCase().includes(qClean)) ||
            (p.material && p.material.toLowerCase().includes(qClean)) ||
            (p.description && p.description.toLowerCase().includes(qClean))
          );
        })
        .slice(0, 5)
    : [];

  const handleExecuteSearch = (term?: string) => {
    const finalTerm = (term !== undefined ? term : searchQuery).trim();
    if (!finalTerm) return;
    setSearchFocused(false);
    setOpen(false);
    navigate({
      to: "/catalogo",
      search: { q: finalTerm },
    });
  };

  const popularChips = ["Virgen del Carmen", "San Judas Tadeo", "Novenas", "Cirios", "Rosarios", "Biblias"];

  return (
    <>
    <header className="sticky top-0 z-40 w-full shadow-md">
      {/* 1. FILA SUPERIOR: LOGO, BUSCADOR INTEGRADO Y CARRITO */}
      <div className="bg-gradient-to-r from-[#4a0e17] via-[#56101c] to-[#4a0e17] border-b border-gold/30 relative z-20">
        <div className="mx-auto max-w-7xl px-2.5 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-1.5 sm:gap-4 md:gap-6">
          
          {/* Botón hamburguesa (móvil) */}
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Abrir menú"
            aria-expanded={open}
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gold/40 text-ivory flex items-center justify-center hover:bg-gold hover:text-burgundy transition shadow-2xs cursor-pointer shrink-0"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Logo de la tienda (al hacer clic en Inicio en '/', sube suavemente arriba con animación) */}
          <Link 
            to="/" 
            onClick={handleInicioClick}
            className="flex items-center gap-2 sm:gap-3 group min-w-0 shrink cursor-pointer"
          >
            <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-gradient-gold flex items-center justify-center shadow-warm group-hover:scale-105 transition-transform border border-gold/40 shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-burgundy sm:w-[22px] sm:h-[22px]">
                <path d="M12 2 V22 M5 9 H19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-serif text-sm sm:text-xl text-ivory font-semibold sm:font-medium tracking-tight group-hover:text-gold transition-colors truncate">
                <span className="hidden md:inline">Artículos Religiosos </span>Getsemaní
              </span>
              <span className="text-[9px] text-gold/80 uppercase tracking-widest leading-none md:hidden truncate">
                Artículos Religiosos
              </span>
            </div>
          </Link>

          {/* BUSCADOR INTEGRADO CENTRAL */}
          <div 
            ref={searchContainerRef} 
            className="hidden md:flex flex-1 max-w-xl relative"
          >
            <div className="relative w-full flex items-center">
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleExecuteSearch();
                  if (e.key === "Escape") setSearchFocused(false);
                }}
                placeholder="Buscar por imagen, libro, rosario, novena..."
                className="w-full h-11 pl-11 pr-20 rounded-full bg-white text-burgundy placeholder:text-burgundy/45 text-sm font-medium border border-gold/40 shadow-inner focus:outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold transition-all"
              />
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gold pointer-events-none">
                <Search className="w-4 h-4" />
              </div>

              {/* Botón limpiar o buscar dentro del input */}
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="p-1 text-burgundy/40 hover:text-burgundy transition cursor-pointer"
                    aria-label="Limpiar búsqueda"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleExecuteSearch()}
                  className="w-8 h-8 rounded-full bg-burgundy hover:bg-gold text-ivory hover:text-burgundy flex items-center justify-center transition shadow-xs cursor-pointer"
                  aria-label="Buscar"
                >
                  <Search className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Desplegable de Resultados en Vivo al enfocar o escribir */}
            {searchFocused && (
              <div className="absolute top-full left-0 right-0 mt-2 rounded-2xl bg-white border border-gold/40 shadow-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="p-3 sm:p-4 max-h-[70vh] overflow-y-auto">
                  {!searchQuery.trim() ? (
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-2.5">
                        Búsquedas frecuentes de devoción
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {popularChips.map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onMouseDown={() => {
                              setSearchQuery(chip);
                              handleExecuteSearch(chip);
                            }}
                            className="px-3 py-1 rounded-full bg-cream border border-gold/25 text-xs text-burgundy hover:bg-gradient-gold hover:text-burgundy transition shadow-2xs cursor-pointer"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : searchSuggestions.length > 0 ? (
                    <div className="space-y-2">
                      <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-2">
                        Artículos encontrados ({searchSuggestions.length})
                      </p>
                      {searchSuggestions.map((p) => (
                        <Link
                          key={p.id}
                          to="/producto/$id"
                          params={{ id: p.slug || p.id }}
                          onClick={() => setSearchFocused(false)}
                          className="flex items-center gap-3 p-2 rounded-xl hover:bg-cream border border-transparent hover:border-gold/30 transition-all group"
                        >
                          <div className="w-11 h-11 rounded-lg bg-white p-0.5 border border-gold/20 shrink-0 overflow-hidden flex items-center justify-center">
                            <img
                              src={p.image}
                              alt={p.name}
                              onError={(e) => {
                                e.currentTarget.src = defaultProductImg;
                              }}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-serif text-sm text-burgundy font-medium group-hover:text-gold transition-colors truncate">
                              {p.name}
                            </h4>
                            <p className="text-[11px] text-burgundy/60 capitalize truncate">
                              {p.category} {p.material && p.material !== "General" ? `· ${p.material}` : ""}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="font-serif text-sm font-bold text-burgundy">
                              {formatCOP(p.price)}
                            </span>
                          </div>
                        </Link>
                      ))}

                      <div className="pt-2 mt-2 border-t border-gold/15 text-center">
                        <button
                          type="button"
                          onMouseDown={() => handleExecuteSearch()}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-gold text-burgundy font-medium text-xs shadow-warm hover:scale-105 transition-transform cursor-pointer"
                        >
                          <span>Ver todos los resultados en el Catálogo</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="py-4 text-center">
                      <p className="text-xs text-burgundy/70 mb-2">
                        No se encontraron coincidencias para "<strong>{searchQuery}</strong>".
                      </p>
                      <button
                        type="button"
                        onMouseDown={() => handleExecuteSearch()}
                        className="text-xs text-gold underline hover:text-burgundy font-medium cursor-pointer"
                      >
                        Explorar todo el catálogo de todos modos
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* ACCIÓN A LA DERECHA: CARRITO DE COMPRAS */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Botón de búsqueda en móvil */}
            <button
              onClick={() => setOpen(true)}
              className="md:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gold/40 text-ivory flex items-center justify-center hover:bg-gold hover:text-burgundy transition shadow-2xs cursor-pointer"
              aria-label="Buscar productos"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Carrito de Compras */}
            <Link
              to="/carrito"
              className={`relative flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2.5 rounded-full bg-gradient-gold text-burgundy font-semibold text-xs sm:text-sm shadow-warm hover:scale-105 transition-all border border-gold/50 ${
                isBouncing ? "scale-110" : ""
              }`}
            >
              <ShoppingCart className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              <span className="hidden sm:inline font-medium">Carrito</span>
              {count > 0 && (
                <span className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-burgundy text-ivory text-[10px] sm:text-[11px] font-bold flex items-center justify-center shadow-xs">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* 2. FILA INFERIOR: ÚNICAMENTE LOS 5 ELEMENTOS DEL MENÚ */}
      {/* Animación fluida: colapsa suavemente sin solapar nunca la fila superior */}
      <div 
        className={`hidden lg:block bg-[#3a0810] transition-[max-height,opacity] duration-300 ease-in-out relative z-10 ${
          showCategoriesBar 
            ? "max-h-16 opacity-100 border-b border-gold/20 overflow-visible" 
            : "max-h-0 opacity-0 border-b-0 pointer-events-none overflow-hidden"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-2">
          <nav className="flex items-center justify-center gap-6 xl:gap-10">
            {/* 1. Inicio (con animación suave subiendo cuando ya estás en '/') */}
            <Link
              to="/"
              onClick={handleInicioClick}
              className="px-4 py-1.5 rounded-full text-sm font-medium text-ivory/90 hover:text-gold hover:bg-white/10 active:scale-95 transition-all duration-150 shrink-0 cursor-pointer select-none"
              activeProps={{ className: "text-gold bg-white/15 font-bold shadow-[0_0_12px_rgba(212,175,55,0.3)] border border-gold/40" }}
              activeOptions={{ exact: true }}
            >
              Inicio
            </Link>

            {/* 2. Catálogo */}
            <Link
              to="/catalogo"
              className="px-4 py-1.5 rounded-full text-sm font-medium text-ivory/90 hover:text-gold hover:bg-white/10 active:scale-95 transition-all duration-150 shrink-0 cursor-pointer select-none"
              activeProps={{ className: "text-gold bg-white/15 font-bold shadow-[0_0_12px_rgba(212,175,55,0.3)] border border-gold/40" }}
            >
              Catálogo
            </Link>

            {/* 3. Menú Desplegable de Categorías (Sin parpadeos ni bugeo) */}
            <div
              ref={dropdownRef}
              className="relative shrink-0"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150 cursor-pointer select-none active:scale-95 ${
                  dropdownOpen 
                    ? "text-gold bg-white/15 font-bold shadow-[0_0_12px_rgba(212,175,55,0.3)] border border-gold/40" 
                    : "text-ivory/90 hover:text-gold hover:bg-white/10"
                }`}
              >
                <span>Categorías</span>
                <ChevronDown className={`w-4 h-4 text-gold transition-transform duration-300 ease-out ${dropdownOpen ? "rotate-180 scale-110" : ""}`} />
              </button>

              {dropdownOpen && (
                <div 
                  className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 w-64 animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="absolute -top-2 left-0 right-0 h-4 bg-transparent" />

                  <div className="rounded-2xl bg-white border border-gold/40 shadow-2xl p-2.5 overflow-hidden">
                    <div className="px-3 py-1.5 text-[11px] font-bold tracking-[0.2em] uppercase text-gold border-b border-gold/15 mb-1 flex items-center justify-between">
                      <span>Colecciones</span>
                      <span className="text-[10px] text-burgundy/40 font-normal">{categories.length} categorías</span>
                    </div>
                    <div className="space-y-0.5 max-h-[60vh] overflow-y-auto">
                      {categories.map((c) => (
                        <Link
                          key={c.id}
                          to="/catalogo"
                          search={{ cat: c.id }}
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm text-burgundy hover:bg-cream hover:text-gold active:scale-98 hover:translate-x-1 transition-all duration-150 font-medium capitalize group"
                        >
                          <span>{c.name}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all text-gold" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 4. Contacto */}
            <Link
              to="/contacto"
              className="px-4 py-1.5 rounded-full text-sm font-medium text-ivory/90 hover:text-gold hover:bg-white/10 active:scale-95 transition-all duration-150 shrink-0 cursor-pointer select-none"
              activeProps={{ className: "text-gold bg-white/15 font-bold shadow-[0_0_12px_rgba(212,175,55,0.3)] border border-gold/40" }}
            >
              Contacto
            </Link>

            {/* 5. Sobre Nosotros */}
            <a
              href="/#sobre-nosotros"
              onClick={scrollToSobreNosotros}
              className="px-4 py-1.5 rounded-full text-sm font-medium text-ivory/90 hover:text-gold hover:bg-white/10 active:scale-95 transition-all duration-150 shrink-0 cursor-pointer select-none"
            >
              Sobre Nosotros
            </a>
          </nav>
        </div>
      </div>

      {/* 3. MENÚ LATERAL MÓVIL (DRAWER) */}
      {open && (
        <>
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 lg:hidden animate-in fade-in duration-200"
            onClick={() => setOpen(false)}
          />
          <nav className="fixed top-0 left-0 bottom-0 w-[85%] max-w-sm bg-ivory border-r border-gold/30 z-50 p-6 flex flex-col justify-between overflow-y-auto lg:hidden animate-in slide-in-from-left duration-300">
            <div className="space-y-6">
              {/* Header del menú móvil */}
              <div className="flex items-center justify-between pb-4 border-b border-gold/20">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-gold flex items-center justify-center text-burgundy font-bold text-xs">
                    ✝
                  </div>
                  <span className="font-serif text-sm font-semibold text-burgundy">
                    Menú Getsemaní
                  </span>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="w-8 h-8 rounded-full bg-burgundy/10 text-burgundy flex items-center justify-center hover:bg-burgundy/20 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Buscador en el menú móvil */}
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleExecuteSearch();
                  }}
                  placeholder="Buscar imágenes, libros, cirios..."
                  className="w-full h-10 pl-9 pr-9 rounded-full bg-white text-burgundy text-xs placeholder:text-burgundy/40 border border-gold/30 focus:outline-none focus:ring-1 focus:ring-gold"
                />
                <Search className="w-4 h-4 text-gold absolute left-3 top-1/2 -translate-y-1/2" />
                <button
                  type="button"
                  onClick={() => handleExecuteSearch()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-burgundy text-ivory flex items-center justify-center text-xs"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Los 5 Enlaces de navegación en móvil */}
              <div className="space-y-1">
                <Link
                  to="/"
                  onClick={handleInicioClick}
                  className="block py-2.5 px-3 rounded-xl font-medium text-sm text-burgundy hover:bg-gold/10 hover:text-gold active:scale-95 transition-all"
                >
                  Inicio
                </Link>

                <Link
                  to="/catalogo"
                  onClick={() => setOpen(false)}
                  className="block py-2.5 px-3 rounded-xl font-medium text-sm text-burgundy hover:bg-gold/10 hover:text-gold active:scale-95 transition-all"
                >
                  Catálogo
                </Link>

                {/* Acordeón de Categorías en móvil */}
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileCatOpen((v) => !v)}
                    className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl font-medium text-sm text-burgundy hover:bg-gold/10 active:scale-95 transition-all"
                  >
                    <span>Categorías</span>
                    <ChevronDown className={`w-4 h-4 text-gold transition-transform ${mobileCatOpen ? "rotate-180" : ""}`} />
                  </button>

                  {mobileCatOpen && (
                    <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-gold/30 ml-3 mt-1">
                      {categories.map((c) => (
                        <Link
                          key={c.id}
                          to="/catalogo"
                          search={{ cat: c.id }}
                          onClick={() => setOpen(false)}
                          className="block py-1.5 px-2 text-xs text-burgundy/80 hover:text-gold capitalize"
                        >
                          {c.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  to="/contacto"
                  onClick={() => setOpen(false)}
                  className="block py-2.5 px-3 rounded-xl font-medium text-sm text-burgundy hover:bg-gold/10 hover:text-gold active:scale-95 transition-all"
                >
                  Contacto
                </Link>

                <a
                  href="/#sobre-nosotros"
                  onClick={scrollToSobreNosotros}
                  className="block py-2.5 px-3 rounded-xl font-medium text-sm text-burgundy hover:bg-gold/10 hover:text-gold active:scale-95 transition-all"
                >
                  Sobre Nosotros
                </a>
              </div>
            </div>

            {/* Footer móvil con botón de carrito */}
            <div className="pt-4 border-t border-gold/20">
              <Link
                to="/carrito"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between p-3 rounded-xl bg-gradient-gold text-burgundy font-semibold text-sm shadow-warm"
              >
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-4 h-4" />
                  <span>Ver Mi Carrito</span>
                </div>
                {count > 0 && (
                  <span className="bg-burgundy text-ivory text-xs px-2 py-0.5 rounded-full">
                    {count}
                  </span>
                )}
              </Link>
            </div>
          </nav>
        </>
      )}
    </header>
    </>
  );
}
