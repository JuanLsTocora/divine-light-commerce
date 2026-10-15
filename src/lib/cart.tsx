import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useProducts, type Product } from "./products";
import { toast } from "sonner";

interface CartItem { id: string; qty: number }
interface CartCtx {
  items: CartItem[];
  add: (id: string, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  detailed: { product: Product; qty: number }[];
  isBouncing: boolean;
}

const Ctx = createContext<CartCtx | null>(null);
const KEY = "luzdivina-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isBouncing, setIsBouncing] = useState(false);
  
  const { data: products = [] } = useProducts();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const add = (id: string, qty = 1) => {
    const prod = products.find((p) => String(p.id) === String(id));
    const maxStock = prod ? (typeof prod.stock === "number" ? prod.stock : 999) : 999;

    if (maxStock <= 0) {
      toast.error("Producto agotado", {
        description: prod ? `${prod.name} no cuenta con unidades disponibles.` : "Sin existencias disponibles.",
      });
      return;
    }

    let addedSuccessfully = false;

    setItems((prev) => {
      const ex = prev.find((i) => String(i.id) === String(id));
      const currentQty = ex ? ex.qty : 0;
      const desiredQty = currentQty + qty;

      if (desiredQty > maxStock) {
        toast.warning("Stock máximo alcanzado", {
          description: `Solo hay ${maxStock} unidades disponibles de "${prod?.name || 'este producto'}". Se ajustó al máximo posible.`,
        });
        addedSuccessfully = true;
        if (ex) {
          return prev.map((i) => (String(i.id) === String(id) ? { ...i, qty: maxStock } : i));
        }
        return [...prev, { id: String(id), qty: maxStock }];
      }

      addedSuccessfully = true;
      if (ex) {
        return prev.map((i) => (String(i.id) === String(id) ? { ...i, qty: desiredQty } : i));
      }
      return [...prev, { id: String(id), qty }];
    });

    if (addedSuccessfully) {
      setIsBouncing(true);
      setTimeout(() => setIsBouncing(false), 900);

      if (prod) {
        toast.success("¡Añadido al carrito!", {
          description: `${prod.name} (${qty > 1 ? `${qty} unidades` : "1 unidad"}) agregado a tu pedido.`,
        });
      } else {
        toast.success("¡Producto añadido al carrito!");
      }
    }
  };

  const remove = (id: string) => {
    setItems((p) => p.filter((i) => String(i.id) !== String(id)));
    toast.info("Producto retirado del carrito.");
  };

  const setQty = (id: string, qty: number) => {
    const prod = products.find((p) => String(p.id) === String(id));
    const maxStock = prod ? (typeof prod.stock === "number" ? prod.stock : 999) : 999;

    if (qty > maxStock) {
      toast.warning("Stock máximo alcanzado", {
        description: `Solo hay ${maxStock} unidades disponibles de "${prod?.name || 'este producto'}".`,
      });
      qty = maxStock;
    }

    setItems((p) =>
      qty <= 0
        ? p.filter((i) => String(i.id) !== String(id))
        : p.map((i) => (String(i.id) === String(id) ? { ...i, qty } : i))
    );
  };

  const clear = () => setItems([]);

  const detailed = items
    .map((i) => ({ product: products.find((p) => String(p.id) === String(i.id))!, qty: i.qty }))
    .filter((x) => x.product);
  const count = detailed.reduce((a, b) => a + b.qty, 0);
  const subtotal = detailed.reduce((a, b) => a + b.product.price * b.qty, 0);

  return (
    <Ctx.Provider value={{ items, add, remove, setQty, clear, count, subtotal, detailed, isBouncing }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}