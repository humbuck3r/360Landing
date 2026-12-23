import { useEffect, useState } from 'react';
import { fetchOffer, type Offer } from '../lib/offer';

export function useOffer() {
  const [offer, setOffer] = useState<Offer | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchOffer(controller.signal)
      .then(setOffer)
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error('No se pudo cargar el precio', error);
        setFailed(true);
      });
    return () => controller.abort();
  }, []);

  return { offer, failed };
}
