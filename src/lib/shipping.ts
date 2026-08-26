import { formatCOP } from "./products";

export const FREE_SHIPPING_THRESHOLD = 250000;

export interface ShippingOption {
  id: string;
  name: string;
  eta: string;
  cost: number;
  /** Si es true, el envío es gratis cuando el subtotal supera el umbral. */
  freeEligible: boolean;
}

export const shippingOptions: ShippingOption[] = [
  {
    id: "tienda",
    name: "Recoger en tienda",
    eta: "Disponible el mismo día · Carrera 20A #50-66, Neiva",
    cost: 0,
    freeEligible: false,
  },
  {
    id: "neiva",
    name: "Envío en Neiva",
    eta: "1 a 2 días hábiles",
    cost: 8000,
    freeEligible: true,
  },
  {
    id: "nacional",
    name: "Envío nacional",
    eta: "3 a 6 días hábiles",
    cost: 18000,
    freeEligible: true,
  },
];

export const getShippingOption = (id: string) =>
  shippingOptions.find((o) => o.id === id) ?? shippingOptions[0];

export const shippingCost = (option: ShippingOption, subtotal: number) => {
  if (option.cost === 0) return 0;
  if (option.freeEligible && subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return option.cost;
};

export const missingForFreeShipping = (subtotal: number) =>
  Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

export const freeShippingLabel = () => `Envío gratis desde ${formatCOP(FREE_SHIPPING_THRESHOLD)}`;
