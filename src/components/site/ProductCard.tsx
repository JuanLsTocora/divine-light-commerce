import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatCOP, type Product } from "@/lib/products";
import defaultProductImg from "@/assets/default-product.png";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const hasMultipleImages = Boolean(product.images && product.images.length > 1);
  const rearImage = hasMultipleImages ? product.images[1] : null;

  return (
    <div className="group relative bg-card rounded-xl sm:rounded-2xl overflow-hidden shadow-card-warm border border-border/60 hover:border-gold transition-all duration-300 hover:shadow-warm hover:-translate-y-1 flex flex-col justify-between">
      <div>
        <Link
          to="/producto/$id"
          params={{ id: product.slug || product.id }}
          className="block aspect-square overflow-hidden bg-[var(--cream)] p-2 sm:p-4 flex items-center justify-center relative border-b border-border/40"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            width={800}
            height={800}
            onError={(e) => { e.currentTarget.src = defaultProductImg; }}
            className={`w-full h-full object-contain transition-all duration-500 drop-shadow-xs ${
              hasMultipleImages ? "group-hover:opacity-0" : "group-hover:scale-105"
            }`}
          />
          {hasMultipleImages && rearImage && (
            <img
              src={rearImage}
              alt={`${product.name} - reverso`}
              loading="lazy"
              width={800}
              height={800}
              onError={(e) => { e.currentTarget.style.display = "none"; }}
              className="w-full h-full object-contain transition-all duration-500 drop-shadow-xs absolute inset-0 p-2 sm:p-4 opacity-0 group-hover:opacity-100 group-hover:scale-105"
            />
          )}
        </Link>
        <div className="p-2.5 sm:p-4 pb-0">
          <p className="text-[9px] sm:text-[10px] tracking-[0.15em] uppercase text-gold font-medium truncate mb-0.5 sm:mb-1">
            {product.material || product.categoryName || "General"}
          </p>
          <Link to="/producto/$id" params={{ id: product.slug || product.id }}>
            <h3 className="font-serif text-xs sm:text-base text-burgundy font-medium leading-snug line-clamp-2 min-h-[2rem] sm:min-h-[2.5rem] hover:text-gold transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>
      </div>

      <div className="p-2.5 sm:p-4 pt-2 sm:pt-3">
        <div className="flex items-center justify-between gap-1 border-t border-gold/15 pt-2">
          <span className="font-serif text-xs sm:text-base md:text-lg font-bold text-burgundy truncate">
            {formatCOP(product.price)}
          </span>
          <button
            onClick={() => add(product.id)}
            aria-label="Añadir al carrito"
            className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-gradient-gold text-burgundy flex items-center justify-center hover:scale-110 active:scale-95 transition-transform shadow-warm cursor-pointer shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
