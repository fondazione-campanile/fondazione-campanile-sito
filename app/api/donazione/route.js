import Stripe from 'stripe';

const MINIMO = 5;
const MASSIMO = 10000;
const IMPORTI_MENSILI = [10, 25, 50];

export async function POST(richiesta) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const { importo, mensile } = await richiesta.json();
  const euro = Number(importo);
  const ogniMese = mensile === true;

  // Mai fidarsi dei dati che arrivano dal browser: si ricontrollano qui
  if (!Number.isInteger(euro) || euro < MINIMO || euro > MASSIMO) {
    return Response.json({ errore: 'Importo non valido' }, { status: 400 });
  }

  // La donazione mensile è possibile solo con gli importi fissi
  if (ogniMese && !IMPORTI_MENSILI.includes(euro)) {
    return Response.json({ errore: 'Importo mensile non valido' }, { status: 400 });
  }

  const origine = new URL(richiesta.url).origin;

  const sessione = await stripe.checkout.sessions.create({
    mode: ogniMese ? 'subscription' : 'payment',
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: 'eur',
          unit_amount: euro * 100,
          product_data: { name: ogniMese ? 'Donazione mensile' : 'Donazione' },
          ...(ogniMese && { recurring: { interval: 'month' } }),
        },
      },
    ],
    ...(!ogniMese && { submit_type: 'donate' }),
    locale: 'it',
    success_url: `${origine}/donazioni/grazie`,
    cancel_url: `${origine}/donazioni`,
  });

  return Response.json({ url: sessione.url });
}