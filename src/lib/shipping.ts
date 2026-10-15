import { formatCOP } from "./products";

export const FREE_SHIPPING_THRESHOLD = 250000;
export const DEFAULT_NEIVA_SHIPPING = 8000;

export interface ShippingOption {
  id: string;
  name: string;
  eta: string;
  cost: number;
  /** Si es true, el envío es gratis cuando el subtotal supera el umbral. */
  freeEligible: boolean;
}

export const buildShippingOptions = (neivaCost: number = DEFAULT_NEIVA_SHIPPING): ShippingOption[] => [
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
    cost: Number(neivaCost) >= 0 ? Number(neivaCost) : DEFAULT_NEIVA_SHIPPING,
    freeEligible: true,
  },
];

export const shippingOptions: ShippingOption[] = buildShippingOptions();

export const getShippingOption = (id: string, neivaCost?: number) => {
  const options = buildShippingOptions(neivaCost);
  return options.find((o) => o.id === id) ?? options[0];
};

export const shippingCost = (
  option: ShippingOption,
  subtotal: number,
  threshold: number = FREE_SHIPPING_THRESHOLD
) => {
  if (option.cost === 0) return 0;
  if (option.freeEligible && subtotal >= threshold) return 0;
  return option.cost;
};

export const missingForFreeShipping = (
  subtotal: number,
  threshold: number = FREE_SHIPPING_THRESHOLD
) => Math.max(0, threshold - subtotal);

export const freeShippingLabel = (threshold: number = FREE_SHIPPING_THRESHOLD) =>
  `Envío gratis desde ${formatCOP(threshold)}`;
