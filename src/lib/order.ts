import type { Product } from "./products";

export interface OrderLine {
  id: string;
  name: string;
  material: string;
  image: string;
  price: number;
  qty: number;
}

export interface Order {
  number: string;
  date: string;
  name: string;
  email: string;
  address?: string;
  shippingName: string;
  shippingCost: number;
  subtotal: number;
  total: number;
  paymentMethod?: string;
  lines: OrderLine[];
}

const KEY = "getsemani-last-order";

export const makeOrderNumber = () => {
  const d = new Date();
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `GET-${stamp}-${rand}`;
};

export const toOrderLines = (detailed: { product: Product; qty: number }[]): OrderLine[] =>
  detailed.map(({ product, qty }) => ({
    id: product.id,
    name: product.name,
    material: product.material,
    image: product.image,
    price: product.price,
    qty,
  }));

export const saveOrder = (order: Order) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(order));
  } catch {}
};

export const loadOrder = (): Order | null => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Order) : null;
  } catch {
    return null;
  }
};
