import { site } from './site';

/* ÉVÉNEMENTS PUBLIÉS SUR LE SITE — à remplir par le développeur.

   Pour publier un événement, ajouter un bloc dans la liste ci-dessous :

   {
     id: 'mariage-exemple',                       // unique, sans espace ni accent
     type: 'Mariage',                             // Mariage, Anniversaire, Cérémonie, Concert, Formation…
     name: "Nom affiché en grand",
     date: '2027-01-23',                          // année-mois-jour
     endDate: '2027-01-25',                       // facultatif : dernier jour, si l'événement dure plusieurs jours
     time: '16:00',                               // facultatif
     place: 'Lieu, Ville',                        // OBLIGATOIRE si l'événement n'a pas lieu au complexe
     organizer: 'Nom',                            // facultatif : organisateur extérieur
     description: 'Texte de présentation.',
     poster: '/images/evenements/affiche.jpg',    // affiche déjà prête (fichier dans public/images/evenements)
     photo: '/images/evenements/photo.jpg',       // OU une simple photo : le site dessine l'affiche lui-même
   },

   Sans `poster` ni `photo`, l'affiche est dessinée avec une photo de la piscine.
   Sur une affiche dessinée par le site, garder la description à 140 caractères au plus.
   Un événement passé disparaît tout seul le lendemain de son dernier jour. */
export const events = [
  {
    id: 'fete-fin-annee-2026',
    type: 'Événement',
    name: "Fête de fin d'année",
    date: '2026-12-28',
    endDate: '2026-12-31',
    description: `Célébrons ensemble la fin d'année dans un cadre exceptionnel\u00a0!\n\nPiscine, bar et lounge, espace VIP, hébergement et restaurant vous attendent à Nabélé Plus. Réservez dès maintenant au ${site.phone} ou sur WhatsApp au ${site.whatsappDisplay}.`,
    poster: '/images/evenements/fete-fin-annee-2026.jpg',
  },
];

export const eventTypes = ['Mariage', 'Anniversaire', 'Cérémonie', 'Concert', 'Événement'];

/* `today` : date du jour (hooks/useToday), au format année-mois-jour.
   Jours restants avant le début : 0 le jour même, négatif si l'événement a commencé. */
export const daysLeft = (event, today) => Math.round((Date.parse(event.date) - Date.parse(today)) / 86400000);

export const upcomingEvents = (today) => events
  .filter((e) => !today || (e.endDate ?? e.date) >= today)
  .sort((a, b) => a.date.localeCompare(b.date));
