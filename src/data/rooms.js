// Chambres du Complexe Nabélé Plus.
const dir = '/images/nabele';

export const rooms = [
  {
    id: 1,
    name: 'Chambre Turquoise',
    slug: 'chambre-turquoise',
    capacity: 2,
    image: `${dir}/chambre-turquoise.jpg`,
    images: [`${dir}/chambre-turquoise.jpg`],
    description: 'Grand lit en bois massif, murs à motifs et coin bureau.',
    amenities: ['Lit double', 'Coin bureau'],
  },
  {
    id: 2,
    name: 'Chambre Orange',
    slug: 'chambre-orange',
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
    capacity: 2,
    image: `${dir}/chambre-rose.jpg`,
    images: [`${dir}/chambre-rose.jpg`, `${dir}/chambre-rose-tv.jpg`],
    description: "Décor moderne et coloré, lit double, climatisation, télévision et salle d'eau attenante.",
    amenities: ['Lit double', 'Climatisation', 'Télévision', "Salle d'eau attenante"],
  },
  // stayId : formule propre à la chambre (ici, la nuitée avec piscine).
  {
    id: 4,
    name: 'Chambre Rouge',
    slug: 'chambre-rouge',
    capacity: 2,
    stayId: 'nuitee-piscine',
    image: `${dir}/chambre-rouge.jpg`,
    images: [`${dir}/chambre-rouge.jpg`, `${dir}/chambre-rouge-lit.jpg`, `${dir}/chambre-rouge-tv.jpg`],
    description: "Grand lit en bois, rideaux rouges et fleuris, climatisation et télévision. La nuitée comprend l'accès à la piscine.",
    amenities: ['Lit double', 'Climatisation', 'Télévision', 'Accès à la piscine'],
  },
  {
    id: 5,
    name: 'Chambre Bleue',
    slug: 'chambre-bleue',
    capacity: 2,
    stayId: 'nuitee-piscine',
    image: `${dir}/chambre-bleue.jpg`,
    images: [`${dir}/chambre-bleue.jpg`],
    description: "Grand lit en bois, rideaux bleus et fleuris, climatisation. La nuitée comprend l'accès à la piscine.",
    amenities: ['Lit double', 'Climatisation', 'Accès à la piscine'],
  },
  {
    id: 6,
    name: 'Chambre Prune',
    slug: 'chambre-prune',
    capacity: 2,
    stayId: 'nuitee-piscine',
    image: `${dir}/chambre-prune.jpg`,
    images: [`${dir}/chambre-prune.jpg`],
    description: "Grand lit en bois avec chevets, plafond lumineux, climatisation. La nuitée comprend l'accès à la piscine.",
    amenities: ['Lit double', 'Climatisation', 'Accès à la piscine'],
  },
];

// Tarifs de l'affiche « Chambres de passage » (GNF).
export const stays = [
  { id: 'simple-1h', name: 'Chambre simple, 1 heure', detail: 'Chambre de passage', price: 50000 },
  { id: 'vip-1h', name: 'Chambre VIP, 1 heure', detail: 'Chambre de passage', price: 100000 },
  { id: 'journee', name: 'Journée', detail: 'De 10h à 18h', price: 200000 },
  { id: 'nuitee', name: 'Nuitée', detail: "Chambres Kankan, Sérédou et N'Zérékoré, sans accès piscine", price: 250000, perNight: true },
  { id: 'nuitee-piscine', name: 'Nuitée avec piscine', detail: 'Autres chambres, accès piscine pour le couple', price: 350000, perNight: true },
];

// Espace insécable normale : l'espace fine de fr-FR est illisible en gras penché.
export const gnf = (n) => `${n.toLocaleString('fr-FR').replace(/\s/g, '\u00a0')}\u00a0GNF`;
const nightFrom = `Nuitée dès ${gnf(Math.min(...stays.filter((s) => s.perNight).map((s) => s.price)))}`;

// Prix de la nuit : celui de la chambre si elle a sa formule, sinon « dès » le plus bas.
export const nightPrice = (room) => {
  const own = stays.find((s) => s.id === room.stayId);
  return own ? `Nuitée ${gnf(own.price)}` : nightFrom;
};
