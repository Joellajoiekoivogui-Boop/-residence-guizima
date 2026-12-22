import { site } from '../data/site';

/* Affiche d'événement au format statut WhatsApp / story Facebook (9:16).
   Le haut et le bas restent sans texte essentiel : les applications y posent leurs boutons. */
export const POSTER_W = 1080;
export const POSTER_H = 1920;

const NAVY = '#050f4d';
const BLUE = '#0b2fb0';
const title = (size) => `italic 800 ${size}px Kanit, sans-serif`;
const body = (size, weight = 400) => `${weight} ${size}px Kanit, sans-serif`;

export const loadImage = (src) => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = () => reject(new Error('Image illisible'));
  img.src = src;
});

const loadFonts = () => Promise.all([title(80), body(40), body(40, 600)].map((f) => document.fonts.load(f, 'É')));

/* « 2027-01-24 » → { weekday, day, month, year } en français. */
export function dateParts(value) {
  if (!value) return null;
  const d = new Date(`${value}T12:00:00`);
  if (Number.isNaN(d.getTime())) return null;
  const get = (opts) => d.toLocaleDateString('fr-FR', opts);
  return { weekday: get({ weekday: 'long' }), day: String(d.getDate()), month: get({ month: 'long' }), year: String(d.getFullYear()) };
}

/* Date complète en une ligne : « Samedi 23 janvier 2027 à 16h » ou « Du 12 au 28 janvier 2027 ». */
export function dateText({ date, endDate, time }) {
  const d = dateParts(date);
  const end = dateParts(endDate);
  const hour = time ? ` à ${formatTime(time)}` : '';
  if (!end) return `${d.weekday[0].toUpperCase()}${d.weekday.slice(1)} ${d.day} ${d.month} ${d.year}${hour}`;
  const year = d.year === end.year ? '' : ` ${d.year}`;
  const month = !year && d.month === end.month ? '' : ` ${d.month}`;
  return `Du ${d.day}${month}${year} au ${end.day} ${end.month} ${end.year}${hour}`;
}

export const formatTime = (value) => (value ? value.replace(':', 'h').replace(/h00$/, 'h').replace(/^0(\d)/, '$1') : '');

function wrap(ctx, text, maxWidth) {
  const lines = [];
  let line = '';
  for (const word of text.trim().split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/* Réduit la taille jusqu'à ce que le texte tienne dans la largeur et le nombre de lignes voulus. */
function fit(ctx, text, font, { max, min, width, lines }) {
  for (let size = max; ; size -= 2) {
    ctx.font = font(size);
    const out = wrap(ctx, text, width);
    if (size <= min || (out.length <= lines && out.every((l) => ctx.measureText(l).width <= width))) return { size, out };
  }
}

function cover(ctx, img, x, y, w, h, focusY = 0.5) {
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const sw = w / scale;
  const sh = h / scale;
  ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) * focusY, sw, sh, x, y, w, h);
}

function box(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export async function drawPoster(canvas, { type, name, date, endDate, time, place, description, photo, focusY }) {
  // Réseau instable : sans logo ou sans police, l'affiche se fait quand même. Seule la photo est indispensable.
  const [img, logo] = await Promise.all([
    loadImage(photo),
    loadImage('/images/nabele/logo-mk.webp').catch(() => null),
    loadFonts().catch(() => null),
  ]);
  // Dessin hors écran, copié d'un coup : l'aperçu ne clignote pas pendant la saisie.
  const buffer = document.createElement('canvas');
  buffer.width = POSTER_W;
  buffer.height = POSTER_H;
  const ctx = buffer.getContext('2d');
  const cx = POSTER_W / 2;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, POSTER_W, POSTER_H);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  // Photo et enseigne
  cover(ctx, img, 0, 0, POSTER_W, 900, focusY);
  box(ctx, cx - 300, 150, 600, 132, 66, '#ffffff');
  const lh = 92;
  const lw = logo ? (logo.naturalWidth / logo.naturalHeight) * lh : 0;
  if (logo) ctx.drawImage(logo, cx - 268, 170, lw, lh);
  const nameX = logo ? cx - 268 + lw + 22 : cx - 140;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#0a5ae0';
  ctx.font = body(30, 600);
  ctx.fillText('Complexe', nameX, 205);
  ctx.fillStyle = NAVY;
  ctx.font = title(50);
  ctx.fillText('Nabélé Plus', nameX, 254);
  ctx.textAlign = 'center';

  // Plaque bleue : type puis nom de l'événement
  const t = fit(ctx, (name || "Nom de l'événement").toLocaleUpperCase('fr-FR'), title, { max: 118, min: 48, width: 860, lines: 3 });
  const lineH = t.size * 1.1;
  const plateH = 130 + t.out.length * lineH;
  const plateY = 1130 - plateH;
  box(ctx, 44, plateY - 16, POSTER_W - 88, plateH + 32, 76, '#1277f5');
  box(ctx, 52, plateY - 8, POSTER_W - 104, plateH + 16, 68, '#ffffff');
  const g = ctx.createLinearGradient(0, plateY, 0, plateY + plateH);
  g.addColorStop(0, BLUE);
  g.addColorStop(1, NAVY);
  box(ctx, 60, plateY, POSTER_W - 120, plateH, 60, g);

  ctx.font = title(54);
  const pillW = ctx.measureText(type).width + 110;
  box(ctx, cx - pillW / 2, plateY - 52, pillW, 104, 52, '#ffd90a');
  ctx.fillStyle = NAVY;
  ctx.fillText(type, cx, plateY + 18);

  ctx.fillStyle = '#ffffff';
  ctx.font = title(t.size);
  t.out.forEach((l, i) => ctx.fillText(l, cx, plateY + 78 + t.size * 0.9 + i * lineH));

  // La date, en très grand
  const d = dateParts(date);
  const end = dateParts(endDate);
  const dayText = d ? d.day : '--';
  const side = d
    ? [[end ? 'du' : d.weekday, 62, '#0a5ae0'], [d.month, 128, NAVY], [[end ? `au ${end.day} ${end.month} ${end.year}` : d.year, time && `à ${formatTime(time)}`].filter(Boolean).join(' '), 78, '#0a5ae0']]
    : [['Choisissez', 62, '#0a5ae0'], ['la date', 128, NAVY], ['', 78, NAVY]];
  const upper = side.map(([s, size, color], i) => [i === 2 ? s : s.toLocaleUpperCase('fr-FR'), size, color]);
  ctx.font = title(330);
  const dayW = ctx.measureText(dayText).width;
  const sideW = Math.max(...upper.map(([s, size]) => { ctx.font = title(size); return ctx.measureText(s).width; }));
  const gap = 44;
  const k = Math.min(1, 960 / (dayW + gap + sideW));
  ctx.save();
  ctx.translate(cx, 1452);
  ctx.scale(k, k);
  ctx.textAlign = 'left';
  const left = -(dayW + gap + sideW) / 2;
  ctx.fillStyle = '#1277f5';
  ctx.font = title(330);
  ctx.fillText(dayText, left, 0);
  [-204, -78, 0].forEach((y, i) => {
    const [s, size, color] = upper[i];
    ctx.fillStyle = color;
    ctx.font = title(size);
    ctx.fillText(s, left + dayW + gap, y);
  });
  ctx.restore();

  // Description
  if (description.trim()) {
    const p = fit(ctx, description, body, { max: 48, min: 34, width: 900, lines: 3 });
    ctx.fillStyle = '#26366f';
    const h = p.size * 1.32;
    const top = 1592 - (p.out.length * h) / 2;
    p.out.forEach((l, i) => ctx.fillText(l, cx, top + p.size * 0.95 + i * h));
  }

  // Lieu et contact
  const f = ctx.createLinearGradient(0, 1700, 0, POSTER_H);
  f.addColorStop(0, BLUE);
  f.addColorStop(1, NAVY);
  ctx.fillStyle = f;
  ctx.fillRect(0, 1700, POSTER_W, POSTER_H - 1700);
  ctx.fillStyle = '#ffffff';
  ctx.font = body(42, 600);
  ctx.fillText(place ?? site.address, cx, 1764);
  ctx.fillStyle = '#1fe3ff';
  ctx.font = body(42, 600);
  ctx.fillText(`WhatsApp ${site.whatsappDisplay}`, cx, 1822);

  return () => {
    canvas.width = POSTER_W;
    canvas.height = POSTER_H;
    canvas.getContext('2d').drawImage(buffer, 0, 0);
  };
}

/* Adresse propre à l'événement, sur le site où l'on se trouve. */
export const eventUrl = (event) => `${window.location.origin}/evenements/${event.id}`;

/* Message qui accompagne l'affiche. Court, pour que le lien reste visible ; la description est sur la page. */
export const posterText = (event) => [
  `*${event.type} : ${event.name}*`,
  dateText(event),
  event.place ?? `${site.name}, ${site.address}`,
  '',
  eventUrl(event),
].join('\n');
