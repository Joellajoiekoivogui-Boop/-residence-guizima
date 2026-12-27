/* Reçus chiffrés (voir outils/recu.mjs). La clé est après le # du lien : le navigateur ne l'envoie jamais au serveur. */
export async function openReceipt(code) {
  if (!/^[\w-]{22}$/.test(code)) return null;
  const raw = Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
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
