// ============================
// ROOMS DATA — COMPLEXE NABELE PLUS (photos et tarifs repris de l'ancien site : à confirmer)
// ============================

export const rooms = [
  {
    id: 1,
    name: "Chambre Simple",
    slug: "chambre-simple",
    type: "simple",
    price: 400000,
    currency: "GNF",
    capacity: 2,
    size: 25,
    image: "/images/FB_IMG_1777385273345.jpg",
    images: [
      "/images/FB_IMG_1777385273345.jpg",
      "/images/FB_IMG_1777385305453.jpg",
    ],
    description: "Chambre Simple — La nuitée à 400 000 FG avec petit déjeuner inclus. Chambre confortable avec lit double, salle de bain privée et tout le nécessaire pour un séjour agréable.",
    amenities: ["🍳 Petit-déjeuner inclus", "🛏️ Lit double", "❄️ Climatisation", "📺 TV écran plat", "🚿 Salle de bain privée", "🚿 Eau chaude"],
    featured: true,
  },
  {
    id: 2,
    name: "Chambre Salon",
    slug: "chambre-salon",
    type: "salon",
    price: 600000,
    currency: "GNF",
    capacity: 3,
    size: 45,
    image: "/images/FB_IMG_1777385305453.jpg",
    images: [
      "/images/FB_IMG_1777385305453.jpg",
      "/images/FB_IMG_1777385273345.jpg",
    ],
    description: "Chambre Salon — La nuitée à 600 000 FG avec petit déjeuner inclus. Suite spacieuse avec salon séparé, idéale pour un séjour confortable en famille ou en couple.",
    amenities: ["🍳 Petit-déjeuner inclus", "🛋️ Salon séparé", "🛏️ Lit double", "❄️ Climatisation", "📺 TV écran plat", "🚿 Salle de bain privée", "🚿 Eau chaude", "🛎️ Service en chambre"],
    featured: true,
  },
];

export const roomTypes = [
  { value: "all",    label: "Toutes" },
  { value: "simple", label: "Chambre Simple" },
  { value: "salon",  label: "Chambre Salon"  },
];
