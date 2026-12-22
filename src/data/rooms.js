// Chambres du Complexe Nabele Plus.
// price : tarif par nuit en GNF. Laisser null affiche « Tarif sur demande ».
const dir = '/images/nabele';

export const rooms = [
  {
    id: 1,
    name: 'Chambre Turquoise',
    slug: 'chambre-turquoise',
    price: null,
    capacity: 2,
    image: `${dir}/chambre-turquoise.jpg`,
    images: [`${dir}/chambre-turquoise.jpg`],
    description: 'Grand lit en bois massif, murs décorés à la main, coin bureau et rideaux occultants.',
    amenities: ['Lit double', 'Coin bureau', 'Décoration artisanale'],
  },
  {
    id: 2,
    name: 'Chambre Orange',
    slug: 'chambre-orange',
    price: null,
    capacity: 2,
    image: `${dir}/chambre-orange.jpg`,
    images: [`${dir}/chambre-orange.jpg`, `${dir}/chambre-orange-tv.jpg`],
    description: "Ambiance chaleureuse, lit double, climatisation, télévision et salle d'eau attenante.",
    amenities: ['Lit double', 'Climatisation', 'Télévision', "Salle d'eau attenante", 'Coin bureau'],
  },
  {
    id: 3,
    name: 'Chambre Rose',
    slug: 'chambre-rose',
    price: null,
    capacity: 2,
    image: `${dir}/chambre-rose.jpg`,
    images: [`${dir}/chambre-rose.jpg`, `${dir}/chambre-rose-tv.jpg`],
    description: "Décor moderne et coloré, lit double, climatisation, télévision et salle d'eau attenante.",
    amenities: ['Lit double', 'Climatisation', 'Télévision', "Salle d'eau attenante"],
  },
];

export const formatPrice = (room) =>
  room.price ? `${room.price.toLocaleString('fr-FR')} GNF / nuit` : 'Tarif sur demande';
