import { apiUrl } from './config';

/** Respuesta de GET /api/offer (ver server/src/lib/offer.ts). */
export interface Offer {
  currency: string;
  price: number;
  regularPrice: number;
  discountPercent: number;
  savings: number;
}

export async function fetchOffer(signal: AbortSignal): Promise<Offer> {
  const response = await fetch(`${apiUrl}/api/offer`, { signal });
  if (!response.ok) throw new Error(`La API respondió ${response.status}`);
  return response.json();
}

/** 20000 -> 'ARS $20.000' */
export function formatPrice(offer: Offer, amount: number): string {
  return `${offer.currency} $${new Intl.NumberFormat('es-AR').format(amount)}`;
}

/** '20% OFF', o null si no hay descuento o todavía no cargó el precio. */
export function discountLabel(offer: Offer | null): string | null {
  return offer?.discountPercent ? `${offer.discountPercent}% OFF` : null;
}
