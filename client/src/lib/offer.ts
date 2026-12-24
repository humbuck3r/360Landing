import { apiUrl } from './config';

/** Precio del ebook: parte que usa la landing de la respuesta de GET /api/offer (ver server/src/lib/offer.ts). */
export interface Offer {
  currency: string;
  price: number;
}

export async function fetchOffer(signal: AbortSignal): Promise<Offer> {
  const response = await fetch(`${apiUrl}/api/offer`, { signal });
  if (!response.ok) throw new Error(`La API respondió ${response.status}`);
  return response.json();
}

/** 20000 -> 'ARS 20.000' */
export function formatPrice(amount: number, currency = 'ARS'): string {
  return `${currency} ${new Intl.NumberFormat('es-AR').format(amount)}`;
}
