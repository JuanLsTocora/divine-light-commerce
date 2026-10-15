import { formatCOP, type Product } from "./products";

export const WHATSAPP_PHONE = "573157335368";
export const WHATSAPP_DISPLAY = "+57 315 733 5368";
export const STORE_NAME = "Artículos Religiosos Getsemaní";

export const whatsappUrl = (text: string) =>
  `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(text)}`;

export const openWhatsApp = (text: string) => {
  window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
};

export const defaultMessage = () =>
  `Hola, me gustaría más información sobre ${STORE_NAME}.`;

export const productMessage = (product: Product, qty: number, url?: string) => {
  const lines = [
    `*${STORE_NAME}*`,
    `_Atención al Cliente & Pedidos_`,
    ``,
    `¡Hola! Quisiera consultar la disponibilidad de este producto:`,
    `════════════════════════════════`,
    `• *Producto:* ${product.name}`,
  ];

  if (product.material && product.material.trim() !== "" && product.material.toLowerCase() !== "general") {
    lines.push(`• *Material:* ${product.material}`);
  }

  lines.push(
    `• *Cantidad:* ${qty} ${qty === 1 ? "unidad" : "unidades"}`,
    `• *Precio:* ${formatCOP(product.price)}`,
    `════════════════════════════════`
  );

  if (url) {
    lines.push(``, `• *Ver en catálogo:*`, url);
  }

  lines.push(``, `¿Me podrían confirmar si tienen disponibilidad para entrega o envío? ¡Muchas gracias!`);
  return lines.join("\n");
};

export const cartMessage = (
  items: { product: Product; qty: number }[],
  opts: { subtotal: number; shippingName: string; shippingCost: number; total: number },
) => {
  const lines = [
    `*${STORE_NAME}*`,
    `_Pedido desde la Tienda Web_`,
    ``,
    `¡Hola! Deseo realizar el siguiente pedido:`,
    `════════════════════════════════`,
    ...items.map((i) => `• ${i.qty} x *${i.product.name}* (${formatCOP(i.product.price * i.qty)})`),
    `════════════════════════════════`,
    `• *Subtotal:* ${formatCOP(opts.subtotal)}`,
    `• *Envío (${opts.shippingName}):* ${opts.shippingCost === 0 ? "Gratis" : formatCOP(opts.shippingCost)}`,
    `• *Total:* ${formatCOP(opts.total)}`,
    `════════════════════════════════`,
    ``,
    `¿Me confirman las instrucciones para realizar el pago? ¡Muchas gracias!`,
  ];
  return lines.join("\n");
};