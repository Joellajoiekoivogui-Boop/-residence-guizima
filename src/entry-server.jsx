import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { rooms } from './data/rooms';

/* Pages écrites d'avance à la construction du site (vite.config.js) : textes et photos s'affichent
   avant même le chargement du programme. La réservation n'y est pas : elle dépend de l'adresse (?formule=…). */
export const paths = ['/', '/a-propos', '/chambres', ...rooms.map((r) => `/chambres/${r.slug}`),
  '/restaurant', '/piscine', '/lounge', '/evenements', '/galerie', '/contact'];

export const render = (path) => renderToString(<StrictMode><StaticRouter location={path}><App /></StaticRouter></StrictMode>);
