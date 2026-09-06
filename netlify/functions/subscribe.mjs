/**
 * Netlify Function — Enregistrement d'un abonné
 * POST /api/subscribe { email, phone, pushSubscription }
 */
import { getStore } from '@netlify/blobs';

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { email, phone, pushSubscription } = JSON.parse(event.body || '{}');

    if (!email) return { statusCode: 400, body: JSON.stringify({ error: 'Email requis' }) };

    const store = getStore('subscribers');

    await store.setJSON(email.toLowerCase(), {
      email: email.toLowerCase(),
      phone,
      pushSubscription,
      subscribedAt: new Date().toISOString(),
    });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ success: true }),
    };
  } catch (err) {
    console.error('subscribe error:', err);
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
