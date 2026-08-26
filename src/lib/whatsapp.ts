import { formatCOP, type Product } from "./products";

export const WHATSAPP_PHONE = "573157335368";
export const WHATSAPP_DISPLAY = "+57 315 733 5368";
export const STORE_NAME = "Artículos Religiosos Getsemaní";

export const whatsappUrl = (text: string) =>
  `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;

export const openWhatsApp = (text: string) => {
  window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
};

export const defaultMessage = () =>
  `Hola, me gustaría más información sobre ${STORE_NAME}.`;

export const productMessage = (product: Product, qty: number, url?: string) => {
  const lines = [
    `Hola, quisiera información sobre este artículo de ${STORE_NAME}:`,
    "",
    `• ${product.name}`,
    `• Cantidad: ${qty}`,
    `• Precio: ${formatCOP(product.price)}`,
    `• Total: ${formatCOP(product.price * qty)}`,
  ];
  if (url) lines.push("", url);
  return lines.join("\n");
};

export const cartMessage = (
  items: { product: Product; qty: number }[],
  opts: { subtotal: number; shippingName: string; shippingCost: number; total: number },
) => {
  const lines = [
    `Hola, quiero hacer este pedido en ${STORE_NAME}:`,
    "",
    ...items.map((i) => `• ${i.qty} × ${i.product.name} — ${formatCOP(i.product.price * i.qty)}`),
    "",
    `Subtotal: ${formatCOP(opts.subtotal)}`,
    `Envío (${opts.shippingName}): ${opts.shippingCost === 0 ? "Gratis" : formatCOP(opts.shippingCost)}`,
    `Total: ${formatCOP(opts.total)}`,
  ];
  return lines.join("\n");
};
