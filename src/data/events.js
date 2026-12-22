/* ÉVÉNEMENTS PUBLIÉS SUR LE SITE — à remplir par le développeur.

   Pour publier un événement, ajouter un bloc dans la liste ci-dessous :

   {
     id: 'mariage-exemple',                       // unique, sans espace ni accent
     type: 'Mariage',                             // Mariage, Anniversaire, Cérémonie, Concert ou Événement
     name: "Nom affiché en grand",
     date: '2027-01-23',                          // année-mois-jour
     time: '16:00',                               // facultatif
     description: 'Texte de présentation.',
     poster: '/images/evenements/affiche.jpg',    // affiche déjà prête (fichier dans public/images/evenements)
     photo: '/images/evenements/photo.jpg',       // OU une simple photo : le site dessine l'affiche lui-même
   },

   Sans `poster` ni `photo`, l'affiche est dessinée avec une photo de la piscine.
   Sur une affiche dessinée par le site, garder la description à 140 caractères au plus.
   Un événement passé disparaît tout seul le lendemain de sa date. */
export const events = [];

export const eventTypes = ['Mariage', 'Anniversaire', 'Cérémonie', 'Concert', 'Événement'];

/* La Guinée est à l'heure UTC toute l'année. */
export const upcomingEvents = () => {
  const today = new Date().toISOString().split('T')[0];
  return events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
};
