/* Enregistre un reçu chiffré dans public/recus et affiche son lien (à mettre dans le code QR).
   Usage : node outils/recu.mjs < recu.json   (ne jamais ajouter recu.json ni le lien au dépôt : il est public)
   Pour corriger un reçu déjà donné : node outils/recu.mjs "<son lien>" < recu.json
   La clé n'existe que dans le lien : sans lui, personne ne peut lire le reçu. */
import { createCipheriv, createHash, randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const receipt = JSON.stringify(JSON.parse(readFileSync(0, 'utf8')));
const link = process.argv[2]; // lien d'un reçu existant : le corrige sans changer son code QR
const key = link ? Buffer.from(link.split('#')[1], 'base64url') : randomBytes(16);
const iv = randomBytes(12);
const cipher = createCipheriv('aes-128-gcm', key, iv);
const data = Buffer.concat([iv, cipher.update(receipt, 'utf8'), cipher.final(), cipher.getAuthTag()]);
const id = createHash('sha256').update(key).digest('hex').slice(0, 24);

writeFileSync(new URL(`../public/recus/${id}.bin`, import.meta.url), data);
console.log(`https://complexenabeleplus.vercel.app/recu#${key.toString('base64url')}`);
