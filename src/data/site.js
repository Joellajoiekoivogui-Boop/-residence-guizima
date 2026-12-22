/* ==========================================================
   COORDONNÉES DU COMPLEXE — à modifier uniquement ici.
   Une valeur vide ('') masque l'élément correspondant du site.
   ========================================================== */
export const site = {
  name: 'Complexe Nabélé Plus',
  company: 'Massagui et Fils',

  // Email et adresse À CONFIRMER : repris de l'ancien site.
  whatsapp: '224611732841',
  phone: '+224 611 73 28 41',
  email: 'guizima2021@gmail.com',
  address: 'Dapomba, Conakry, Guinée',

  // À COMPLÉTER : lien « Intégrer une carte » de Google Maps, page Facebook.
  mapEmbed: '',
  facebook: '',

  merchantCode: '663779',
  hours: '12h00 – 04h00',
};

export const whatsappLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
