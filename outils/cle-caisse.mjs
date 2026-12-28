/* Crée une nouvelle clé pour la caisse (/caisse) : à refaire si le lien privé a été donné à quelqu'un d'autre.
   Usage : node outils/cle-caisse.mjs
   1. Mettre la ligne publique EN PREMIER dans `publicKeys` (src/lib/receipt.js), sans retirer les anciennes :
      les reçus déjà donnés restent valables, mais l'ancien lien ne peut plus en créer.
   2. Donner le lien privé aux caissiers. Ne jamais l'ajouter au dépôt : il est public. */
const { publicKey, privateKey } = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const { x, y } = await crypto.subtle.exportKey('jwk', publicKey);
const { d } = await crypto.subtle.exportKey('jwk', privateKey);
console.error(`Ligne publique : { x: '${x}', y: '${y}' },`);
console.log(`https://complexenabeleplus.vercel.app/caisse#${d}`);
