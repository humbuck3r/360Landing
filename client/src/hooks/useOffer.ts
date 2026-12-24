import { useEffect, useState } from 'react';
import { fetchOffer, type Offer } from '../lib/offer';

/** Precio del ebook. null mientras carga o si la API no responde: la landing se muestra igual, sin ese precio. */
export function useOffer() {
  const [offer, setOffer] = useState<Offer | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchOffer(controller.signal)
      .then(setOffer)
      .catch((error: unknown) => {
        if (!controller.signal.aborted) console.error('No se pudo cargar el precio', error);
      });
    return () => controller.abort();
  }, []);

  return offer;
}
