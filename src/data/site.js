/* ==========================================================
   COORDONNÉES DU COMPLEXE — à modifier uniquement ici.
   Une valeur vide ('') masque l'élément correspondant du site.
   ========================================================== */
export const site = {
  name: 'Complexe Nabélé Plus',
  company: 'Massagui et Fils',

  // Adresse À CONFIRMER : reprise de l'ancien site.
  whatsapp: '224627943908',
  whatsappDisplay: '+224 627 94 39 08',
  phone: '+224 611 73 28 41',
  email: 'joellakoivogui@gmail.com',
  address: 'Kassogna Chinoiya Carrefour',

  // À COMPLÉTER : lien « Intégrer une carte » de Google Maps, page Facebook.
  mapEmbed: '',
  facebook: '',

  merchantCode: '663779',
  hours: '12h à 4h du matin',
};

export const whatsappLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

// Numéros imprimés sur les reçus de la caisse.
export const receiptContact = { phone: '622 27 21 23', whatsapp: '627 94 39 08' };
