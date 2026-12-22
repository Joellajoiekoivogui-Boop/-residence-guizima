/* ==========================================================
   COORDONNÉES DU COMPLEXE — à modifier uniquement ici.
   Une valeur vide ('') masque l'élément correspondant du site.
   ========================================================== */
export const site = {
  name: 'Complexe Nabele Plus',
  company: 'Massagui et Fils',

  // À CONFIRMER : coordonnées reprises de l'ancien site.
  whatsapp: '224621997257',
  phone: '+224 621 997 257',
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
