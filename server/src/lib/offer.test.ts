import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getOffer } from './offer.ts';

const env = { PRICE: '20000', REGULAR_PRICE: '25000' };

test('calcula el descuento y el ahorro', () => {
  assert.deepEqual(getOffer(env), {
    currency: 'ARS',
    price: 20000,
    regularPrice: 25000,
    discountPercent: 20,
    savings: 5000,
  });
});

test('con precios iguales no hay descuento', () => {
  const offer = getOffer({ ...env, PRICE: '25000' });
  assert.equal(offer.discountPercent, 0);
  assert.equal(offer.savings, 0);
});

test('rechaza precios mal cargados', () => {
  assert.throws(() => getOffer({ ...env, PRICE: '20.000,00' }), /PRICE/);
  assert.throws(() => getOffer({ ...env, PRICE: '30000' }), /mayor/);
});
