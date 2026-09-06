export const menuCategories = [
  { id: "grillades", label: "Grillades & Viandes", icon: "🍖" },
  { id: "poissons",  label: "Poissons & Fruits de Mer", icon: "🐟" },
  { id: "bieres",    label: "Bières", icon: "🍺" },
  { id: "softs",     label: "Boissons Soft", icon: "🥤" },
  { id: "alcools",   label: "Alcools", icon: "🥃" },
  { id: "autres",    label: "Chicha & Autres", icon: "✨" },
];

export const menuItems = [
  /* ── GRILLADES & VIANDES ─────────────────────────── */
  { id: 1,  category: "grillades", name: "Poulet Entier",      description: "Poulet entier grillé aux épices maison",           price: 120000, isPopular: true,  isVegetarian: false },
  { id: 2,  category: "grillades", name: "Demi Poulet",        description: "Demi poulet grillé, accompagnement au choix",      price: 70000,  isPopular: true,  isVegetarian: false },
  { id: 3,  category: "grillades", name: "Cuisse de Poulet",   description: "Cuisse grillée marinée aux épices locales",        price: 50000,  isPopular: false, isVegetarian: false },
  { id: 4,  category: "grillades", name: "Chawarma Viande",    description: "Chawarma à la viande, sauce maison, galette",      price: 40000,  isPopular: true,  isVegetarian: false },
  { id: 5,  category: "grillades", name: "Chawarma Poulet",    description: "Chawarma au poulet, sauce maison, galette",        price: 30000,  isPopular: true,  isVegetarian: false },
  { id: 6,  category: "grillades", name: "Brochette",          description: "Brochettes grillées assaisonnées",                 price: 70000,  isPopular: false, isVegetarian: false },
  { id: 7,  category: "grillades", name: "Soupe",              description: "Soupe maison cuisinée à la guinéenne",             price: 70000,  isPopular: false, isVegetarian: false },

  /* ── POISSONS & FRUITS DE MER ────────────────────── */
  { id: 8,  category: "poissons",  name: "Poisson Grande Taille",   description: "Poisson frais grillé ou braisé (grande taille)",    price: 200000, isPopular: true,  isVegetarian: false },
  { id: 9,  category: "poissons",  name: "Poisson Taille XL",       description: "Poisson frais grillé ou braisé (taille XL)",        price: 180000, isPopular: false, isVegetarian: false },
  { id: 10, category: "poissons",  name: "Poisson Taille L",        description: "Poisson frais grillé ou braisé (taille L)",         price: 150000, isPopular: false, isVegetarian: false },
  { id: 11, category: "poissons",  name: "Poisson Taille M",        description: "Poisson frais grillé ou braisé (taille M)",         price: 120000, isPopular: true,  isVegetarian: false },
  { id: 12, category: "poissons",  name: "Poisson Taille S",        description: "Poisson frais grillé ou braisé (taille S)",         price: 100000, isPopular: false, isVegetarian: false },
  { id: 13, category: "poissons",  name: "Poisson Petite Taille",   description: "Poisson frais grillé ou braisé (petite taille)",    price: 80000,  isPopular: false, isVegetarian: false },
  { id: 14, category: "poissons",  name: "Crevette",                description: "Crevettes grillées aux épices africaines",          price: 100000, isPopular: true,  isVegetarian: false },

  /* ── BIÈRES ──────────────────────────────────────── */
  { id: 15, category: "bieres", name: "33 Export — Bouteille",  description: "Bière blonde légère",                   price: 10000, isPopular: true,  isVegetarian: false },
  { id: 16, category: "bieres", name: "33 Export — Boîte",     description: "Bière blonde légère en canette",        price: 15000, isPopular: false, isVegetarian: false },
  { id: 17, category: "bieres", name: "Doppel — Bouteille",    description: "Bière maltée brassée localement",       price: 10000, isPopular: false, isVegetarian: false },
  { id: 18, category: "bieres", name: "Doppel — Boîte",        description: "Bière maltée en canette",               price: 15000, isPopular: false, isVegetarian: false },
  { id: 19, category: "bieres", name: "Guiluxe — Bouteille",   description: "Bière guinéenne de luxe",               price: 10000, isPopular: true,  isVegetarian: false },
  { id: 20, category: "bieres", name: "Guiluxe — Boîte",       description: "Bière guinéenne de luxe en canette",    price: 15000, isPopular: false, isVegetarian: false },
  { id: 21, category: "bieres", name: "Beaufort — Bouteille",  description: "Bière blonde Beaufort",                 price: 10000, isPopular: false, isVegetarian: false },
  { id: 22, category: "bieres", name: "Beaufort — Boîte",      description: "Bière blonde Beaufort en canette",      price: 15000, isPopular: false, isVegetarian: false },
  { id: 23, category: "bieres", name: "Faxe Noir",             description: "Bière brune Faxe",                      price: 25000, isPopular: true,  isVegetarian: false },
  { id: 24, category: "bieres", name: "Faxe Blanc",            description: "Bière blanche Faxe",                   price: 15000, isPopular: false, isVegetarian: false },
  { id: 25, category: "bieres", name: "Desperado",             description: "Bière aromatisée tequila",              price: 25000, isPopular: true,  isVegetarian: false },
  { id: 26, category: "bieres", name: "Heineken",              description: "Bière blonde Heineken importée",        price: 25000, isPopular: true,  isVegetarian: false },
  { id: 27, category: "bieres", name: "Guiness",               description: "Stout irlandais Guiness",               price: 25000, isPopular: true,  isVegetarian: false },
  { id: 28, category: "bieres", name: "Breezer",               description: "Boisson fruitée alcoolisée Breezer",    price: 25000, isPopular: false, isVegetarian: false },
  { id: 29, category: "bieres", name: "Red Bull",              description: "Boisson énergisante Red Bull",          price: 25000, isPopular: true,  isVegetarian: false },

  /* ── BOISSONS SOFT ───────────────────────────────── */
  { id: 30, category: "softs", name: "Fanta",        description: "Soda à l'orange bien frais",        price: 15000, isPopular: false, isVegetarian: true },
  { id: 31, category: "softs", name: "Coca Cola",    description: "Coca Cola bien frais",              price: 15000, isPopular: true,  isVegetarian: true },
  { id: 32, category: "softs", name: "Sagiko",       description: "Jus Sagiko aux fruits tropicaux",   price: 15000, isPopular: true,  isVegetarian: true },
  { id: 33, category: "softs", name: "Play",         description: "Boisson rafraîchissante Play",      price: 15000, isPopular: false, isVegetarian: true },
  { id: 34, category: "softs", name: "Tonic",        description: "Eau tonique",                       price: 15000, isPopular: false, isVegetarian: true },
  { id: 35, category: "softs", name: "XXL",          description: "Boisson énergisante XXL",           price: 15000, isPopular: false, isVegetarian: true },
  { id: 36, category: "softs", name: "Incolac",      description: "Boisson chocolatée Incolac",        price: 20000, isPopular: false, isVegetarian: true },
  { id: 37, category: "softs", name: "Lait Carton",  description: "Lait en carton",                    price: 30000, isPopular: false, isVegetarian: true },

  /* ── ALCOOLS FORTS ───────────────────────────────── */
  { id: 38, category: "alcools", name: "Jack Daniel's 70 cl", description: "Whisky américain Tennessee — bouteille 70 cl", price: 300000, isPopular: true, isVegetarian: false },

  /* ── CHICHA & AUTRES ─────────────────────────────── */
  { id: 39, category: "autres", name: "Chicha",  description: "Narguilé aux saveurs de votre choix",  price: 60000, isPopular: true,  isVegetarian: false },
];
