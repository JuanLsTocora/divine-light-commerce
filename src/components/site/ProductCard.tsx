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
    <div className="group relative bg-card rounded-lg overflow-hidden shadow-card-warm border border-border/60 hover:border-gold transition-all duration-500 hover:shadow-warm hover:-translate-y-1">
      <Link
        to="/producto/$id"
        params={{ id: product.slug || product.id }}
        className="block aspect-square overflow-hidden bg-[var(--cream)] p-4 flex items-center justify-center relative"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={800}
          height={800}
          onError={(e) => { e.currentTarget.src = defaultProductImg; }}
          className={`w-full h-full object-contain transition-all duration-500 drop-shadow-sm ${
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
            className="w-full h-full object-contain transition-all duration-500 drop-shadow-sm absolute inset-0 p-4 opacity-0 group-hover:opacity-100 group-hover:scale-105"
          />
        )}
      </Link>
      <div className="p-5">
        <p className="text-[10px] tracking-[0.2em] uppercase text-gold mb-1">{product.material}</p>
        <Link to="/producto/$id" params={{ id: product.slug || product.id }}>
          <h3 className="font-serif text-lg text-burgundy leading-snug line-clamp-2 hover:text-gold transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-serif text-xl text-burgundy">{formatCOP(product.price)}</span>
          <button
            onClick={() => add(product.id)}
            aria-label="Añadir al carrito"
            className="w-10 h-10 rounded-full bg-gradient-gold text-burgundy flex items-center justify-center hover:scale-110 transition-transform shadow-warm cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}