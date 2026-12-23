/**
 * Entrega y tarifa de servicio con su precio exacto (1 unidad).
 *
 * Shopify no deja fijar el precio de una línea desde la web en el plan Basic, y
 * los productos originales valen $0.10: una entrega de $27 salía como «270» en
 * la página de pago. Estos dos productos tienen una variante por precio
 * («$27», «$10.20»). Si el precio no existe, o la variante no cuesta EXACTAMENTE
 * lo mismo, se devuelve null y el pago usa el método original de $0.10.
 */
import { storefrontApiRequest } from "@/lib/shopify";

const QUERY = `
  query exactFees($delivery: [SelectedOptionInput!]!, $service: [SelectedOptionInput!]!) {
    delivery: product(handle: "entrega-a-domicilio") {
      variantBySelectedOptions(selectedOptions: $delivery) { id availableForSale price { amount } }
    }
    service: product(handle: "tarifa-de-servicio") {
      variantBySelectedOptions(selectedOptions: $service) { id availableForSale price { amount } }
    }
  }
`;

type Variant = { id: string; availableForSale: boolean; price: { amount: string } } | null | undefined;

type ExactFees = { deliveryId: string | null; serviceId: string | null };

/** Las cantidades llegan en unidades de $0.10, igual que en el método original. */
export async function findExactFees(deliveryUnits: number, serviceUnits: number): Promise<ExactFees> {
  const none: ExactFees = { deliveryId: null, serviceId: null };
  if (deliveryUnits <= 0 && serviceUnits <= 0) return none;
  try {
    const request = storefrontApiRequest(QUERY, {
      delivery: [{ name: "Tarifa", value: "$" + deliveryUnits / 10 }],
      service: [{ name: "Tarifa", value: "$" + (serviceUnits / 10).toFixed(2) }],
    });
    // Nunca retrasar el pago: si Shopify tarda, método original.
    const timeout = new Promise<null>((resolve) => setTimeout(() => resolve(null), 3000));
    const data = await Promise.race([request, timeout]);
    const pick = (v: Variant, units: number) =>
      v?.availableForSale && units > 0 && Math.round(parseFloat(v.price.amount) * 100) === units * 10 ? v.id : null;
    return {
      deliveryId: pick(data?.data?.delivery?.variantBySelectedOptions, deliveryUnits),
      serviceId: pick(data?.data?.service?.variantBySelectedOptions, serviceUnits),
    };
  } catch (error) {
    console.error("[exactFees] se usa el método original:", error);
    return none;
  }
}
