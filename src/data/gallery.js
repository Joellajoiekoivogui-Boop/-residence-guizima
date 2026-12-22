const dir = '/images/nabele';

export const galleryImages = [
  { id: 1, src: `${dir}/piscine-nuit.jpg`, alt: 'La piscine illuminée, de nuit', category: 'piscine' },
  { id: 2, src: `${dir}/piscine-vue-ensemble.jpg`, alt: "Vue d'ensemble de l'espace piscine", category: 'piscine' },
  { id: 3, src: `${dir}/piscine-facade.jpg`, alt: 'La piscine et la façade du complexe', category: 'piscine' },
  { id: 4, src: `${dir}/piscine-reflets.jpg`, alt: "Reflets sur l'eau en soirée", category: 'piscine' },
  { id: 5, src: `${dir}/bar.jpg`, alt: 'Le bar', category: 'lounge' },
  { id: 6, src: `${dir}/salon-vip.jpg`, alt: 'Salon capitonné', category: 'lounge' },
  { id: 7, src: `${dir}/salon-lounge.jpg`, alt: 'Salon lounge avec vue sur la piscine', category: 'lounge' },
  { id: 8, src: `${dir}/terrasse-lounge.jpg`, alt: 'La terrasse couverte', category: 'lounge' },
  { id: 9, src: `${dir}/poisson-braise.jpg`, alt: 'Poisson braisé, frites et salade', category: 'restaurant' },
  { id: 10, src: `${dir}/poulet.jpg`, alt: 'Poulet et attiéké', category: 'restaurant' },
  { id: 11, src: `${dir}/shawarma.jpg`, alt: 'Shawarma', category: 'restaurant' },
];

export const galleryCategories = [
  { id: 'all', label: 'Tout' },
  { id: 'piscine', label: 'Piscine' },
  { id: 'lounge', label: 'Lounge & Bar' },
  { id: 'restaurant', label: 'Restaurant' },
];
