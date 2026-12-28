import { dateText } from './poster';
import { receiptContact } from '../data/site';

/* Deux sortes de codes après le # du lien /recu (le navigateur ne les envoie jamais au serveur) :
   - 22 caractères : clé d'un reçu chiffré enregistré dans public/recus (outils/recu.mjs) ;
   - « 1.… » : reçu entier en majuscules et chiffres (code QR plus petit), signé par la caisse (/caisse). Rien n'est enregistré, et un reçu inventé est refusé. */

// Clés publiques de la caisse, la plus récente en premier (outils/cle-caisse.mjs).
export const publicKeys = [
  { x: 'uNnFExAvT3sjNNciS-GFbxO3ynmbekykE0Bf1Gh67_0', y: '2vW6Y86PoquNqGD0pw2HYYC3x4wcRa4w05bToVIlGrM' },
];

export const algorithm = { name: 'ECDSA', namedCurve: 'P-256', hash: 'SHA-256' };
export const importKey = (jwk, use) => crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', ...jwk }, algorithm, false, [use]);

export const fromCode = (code) => Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

/* Deux octets → trois caractères que le code QR range serré. Un 0 ou 1 final dit si le dernier octet est de trop,
   et évite un point en fin de lien. */
const letters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-./:+';
export const toLetters = (bytes) => {
  let text = '';
  for (let i = 0; i < bytes.length; i += 2) {
    const n = bytes[i] * 256 + (bytes[i + 1] ?? 0);
    text += letters[Math.floor(n / 1681)] + letters[Math.floor(n / 41) % 41] + letters[n % 41];
  }
  return text + (bytes.length % 2);
};
const fromLetters = (text) => {
  const bytes = [];
  for (let i = 0; i + 3 < text.length; i += 3) {
    const n = [...text.slice(i, i + 3)].reduce((sum, c) => sum * 41 + letters.indexOf(c), 0);
    bytes.push(n >> 8, n & 255);
  }
  return Uint8Array.from(text.at(-1) === '1' ? bytes.slice(0, -1) : bytes);
};

/* Mots fréquents, pour un code QR plus petit. Ne JAMAIS modifier ce texte : les reçus déjà donnés en dépendent. */
export const words = new TextEncoder().encode('Mobile Money"Cérémonie ou événement"Anniversaire"Bain de nuit"Piscine en journée"Chambre VIP, 1 heure"Chambre simple, 1 heure"Réservation de la chambre "Chambre, journée"Chambre, nuitée"Chambre avec accès à la piscine"Accès à la piscine et découpage du gâteau d\'anniversaire"MA-00"MS-00"Espèces"Massa"Marceline"Joël"Orange Money","2027-01-","2027-0","N° ","62",[["","",1,250000],["","",1,350000]]]');

/* Étiquette d'une prestation : « Samedi 2 janvier 2027 · 2 × 350 000 ». */
const detail = (from, to, count, price) => [
  from && dateText({ date: from, endDate: to }).replace(/\b1 (?=\p{L})/gu, '1er '),
  count > 1 && `${count} × ${price.toLocaleString('fr-FR').replace(/\s/g, '\u00a0')}`,
].filter(Boolean).join(' · ');

export const expand = ([number, date, client, phone, room, payment, cashier, signature, items]) => ({
  number,
  date: dateText({ date }).replace(/^\S+ /, '').replace(/^1 /, '1er '),
  client,
  phone,
  room,
  payment,
  cashier,
  signature,
  contact: receiptContact,
  items: items.map(([label, from, to, count, price]) => ({ label, detail: detail(from, to, count, price), amount: count * price })),
});

async function openSigned(code) {
  try {
    const bytes = fromLetters(code);
    const data = bytes.slice(0, -64);
    for (const jwk of publicKeys) {
      if (await crypto.subtle.verify(algorithm, await importKey(jwk, 'verify'), bytes.slice(-64), data)) {
        const { inflateSync } = await import('fflate');
        return expand(JSON.parse(new TextDecoder().decode(inflateSync(data, { dictionary: words }))));
      }
    }
  } catch { /* code abîmé */ }
  return null;
}

async function openStored(code) {
  const raw = fromCode(code);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', raw));
  const id = [...digest].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 24);

  const response = await fetch(`/recus/${id}.bin`); // hors connexion : l'erreur remonte à la page
  if (!response.ok) return null;
  const data = new Uint8Array(await response.arrayBuffer());
  try {
    const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
    const clear = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(0, 12) }, key, data.slice(12));
    return JSON.parse(new TextDecoder().decode(clear));
  } catch {
    return null;
  }
}

export async function openReceipt(code) {
  if (/^1\.[0-9A-Z./:+-]{100,}$/.test(code)) return openSigned(code.slice(2));
  return /^[\w-]{22}$/.test(code) ? openStored(code) : null;
}
