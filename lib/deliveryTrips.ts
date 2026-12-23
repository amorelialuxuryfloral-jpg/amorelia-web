/**
 * One delivery fee per TRIP, not per bouquet.
 *
 * A trip = same address + same day + same hour. Bouquets that travel together
 * pay the delivery once; another address, day or hour is another trip and pays
 * its own. FedEx parcels are never merged: each one keeps the rate FedEx quoted
 * for that parcel.
 */
import type { CartItem } from "@/stores/cartStore";

type TripItem = Pick<
  CartItem,
  "id" | "deliveryMethod" | "deliveryAddress" | "deliveryDate" | "deliveryHour" | "deliveryCost" | "fedexServiceCode"
>;

export interface DeliveryTrip<T extends TripItem = CartItem> {
  items: T[];
  cost: number;
}

function normalizeAddress(address: string): string {
  return address
    .toLowerCase()
    .replace(/[.,#]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function groupDeliveryTrips<T extends TripItem>(items: T[]): DeliveryTrip<T>[] {
  const trips = new Map<string, DeliveryTrip<T>>();
  for (const item of items) {
    if (item.deliveryMethod !== "delivery" || !item.deliveryAddress || item.deliveryAddress === "Store pickup") continue;
    const key = item.fedexServiceCode
      ? `fedex:${item.id}`
      : [normalizeAddress(item.deliveryAddress), item.deliveryDate || "", item.deliveryHour || ""].join("|");
    const cost = item.deliveryCost || 0;
    const trip = trips.get(key);
    if (trip) {
      trip.items.push(item);
      // Same address → same fee. If they ever differ (room decor has its own
      // rate), the trip costs the higher one, never the sum.
      trip.cost = Math.max(trip.cost, cost);
    } else {
      trips.set(key, { items: [item], cost });
    }
  }
  return [...trips.values()];
}

export function totalDeliveryCost(items: TripItem[]): number {
  return parseFloat(groupDeliveryTrips(items).reduce((sum, t) => sum + t.cost, 0).toFixed(2));
}
