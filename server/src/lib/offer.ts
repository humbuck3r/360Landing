export interface Offer {
  currency: string;
  price: number;
  regularPrice: number;
  /** Porcentaje entero de descuento; 0 = sin descuento. */
  discountPercent: number;
  savings: number;
}

type Env = Record<string, string | undefined>;

function readPrice(env: Env, name: string): number {
  const value = Number(env[name]);
  if (!Number.isFinite(value) || value <= 0) throw new Error(`${name} tiene que ser un número mayor a 0`);
  return value;
}

export function getOffer(env: Env): Offer {
  const price = readPrice(env, 'PRICE');
  const regularPrice = readPrice(env, 'REGULAR_PRICE');
  if (price > regularPrice) throw new Error('PRICE no puede ser mayor que REGULAR_PRICE');

  const savings = regularPrice - price;
  return {
    currency: env.CURRENCY || 'ARS',
    price,
    regularPrice,
    discountPercent: Math.round((savings / regularPrice) * 100),
    savings,
  };
}
