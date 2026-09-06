import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatCOP, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <div className="group relative bg-card rounded-lg overflow-hidden shadow-card-warm border border-border/60 hover:border-gold transition-all duration-500 hover:shadow-warm hover:-translate-y-1">
      <Link
        to="/producto/$id"
        params={{ id: product.slug || product.id }}
        className="block aspect-square overflow-hidden bg-[var(--cream)]"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={800}
          height={800}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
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
            className="w-10 h-10 rounded-full bg-gradient-gold text-burgundy flex items-center justify-center hover:scale-110 transition-transform shadow-warm"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
