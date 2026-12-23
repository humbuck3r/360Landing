import { getOffer } from '../../../lib/offer';

// Se calcula en cada pedido: lee los precios del .env al arrancar, no al compilar.
export const dynamic = 'force-dynamic';

export function GET() {
  const headers = {
    'Access-Control-Allow-Origin': process.env.CLIENT_ORIGIN ?? '',
    'Cache-Control': 'no-store',
  };
  try {
    return Response.json(getOffer(process.env), { headers });
  } catch (error) {
    console.error('Oferta mal configurada en .env:', error);
    return Response.json({ error: 'Oferta no disponible' }, { status: 500, headers });
  }
}
