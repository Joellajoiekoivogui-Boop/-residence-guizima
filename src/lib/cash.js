import { deflateSync } from 'fflate';
import qrcode from 'qrcode-generator';
import { loadImage } from './poster';
import { amountInWords } from './amountInWords';
import { algorithm, expand, fromCode, importKey, publicKeys, toLetters, words } from './receipt';
import { site } from '../data/site';

/* ---------- Clé et signature électronique ---------- */

/* La clé vient du lien privé. Renvoie null si ce n'est pas la bonne. */
export async function openCash(d) {
  try {
    const key = await importKey({ ...publicKeys[0], d }, 'sign');
    const test = new Uint8Array([1]);
    const proof = await crypto.subtle.sign(algorithm, key, test);
    return await crypto.subtle.verify(algorithm, await importKey(publicKeys[0], 'verify'), proof, test) ? key : null;
  } catch {
    return null;
  }
}

/* Lien du reçu : tout son contenu, compressé puis signé. */
export async function receiptLink(key, fields) {
  const data = deflateSync(new TextEncoder().encode(JSON.stringify(fields)), { level: 9, dictionary: words });
  const signature = new Uint8Array(await crypto.subtle.sign(algorithm, key, data));
  return `${window.location.origin}/recu#1.${toLetters(new Uint8Array([...data, ...signature]))}`;
}

/* ---------- Dessin (cotes en millimètres, page A5) ---------- */

const PX = 12; // points par millimètre : environ 300 dpi
const W = 148;
const NAVY = '#050f4d';
const GREY = '#33408a';
const LINE = '#6d86cf';
const amount = (n) => n.toLocaleString('fr-FR').replace(/\s/g, '\u00a0');

export async function drawReceipt(fields, link) {
  const r = expand(fields);
  const total = r.items.reduce((sum, i) => sum + i.amount, 0);
  const [logo] = await Promise.all([loadImage('/images/nabele/logo.png'),
    ...['400 40px Kanit', '600 40px Kanit', 'italic 800 40px Kanit', "400 40px 'Mr Dafoe'"].map((f) => document.fonts.load(f, 'Éa'))]);

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const font = (size, weight = 400) => { ctx.font = `${weight === 800 ? 'italic 800' : weight} ${size * PX}px Kanit, sans-serif`; };
  const width = (text) => ctx.measureText(text).width / PX;
  const text = (value, x, y, { size = 3.7, weight = 400, color = NAVY, align = 'left', max } = {}) => {
    font(size, weight);
    if (max && width(value) > max) font(size * max / width(value), weight); // un nom long se resserre
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(value, x * PX, y * PX);
    return width(value);
  };
  const wrap = (value, max, size, weight) => {
    font(size, weight);
    const lines = [];
    for (const word of value.split(' ')) {
      const longer = lines.length ? `${lines.at(-1)} ${word}` : word;
      if (lines.length && width(longer) <= max) lines[lines.length - 1] = longer;
      else lines.push(word);
    }
    return lines;
  };
  const box = (x, y, w, h, radius, fill, stroke) => {
    ctx.beginPath();
    ctx.roundRect(x * PX, y * PX, w * PX, h * PX, radius * PX);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 0.5 * PX; ctx.stroke(); }
  };
  const rule = (x1, x2, y, { color = LINE, size = 0.35, dots = true } = {}) => {
    ctx.setLineDash(dots ? [0.35 * PX, 0.55 * PX] : []);
    ctx.strokeStyle = color;
    ctx.lineWidth = size * PX;
    ctx.beginPath();
    ctx.moveTo(x1 * PX, y * PX);
    ctx.lineTo(x2 * PX, y * PX);
    ctx.stroke();
    ctx.setLineDash([]);
  };

  // La page s'allonge s'il y a beaucoup de prestations.
  const items = r.items.map((i) => ({ ...i, lines: wrap(i.label, 90, 3.8, 600), details: i.detail ? wrap(i.detail, 90, 3.2, 400) : [] }))
    .map((i) => ({ ...i, height: 4.4 + i.lines.length * 5 + i.details.length * 4.6 }));
  const intro = 'Arrêté le présent reçu à la somme de ';
  const spelled = `${amountInWords(total)}.`;
  font(3.5, 600);
  const long = width(spelled);
  font(3.5);
  const oneLine = width(intro) + long <= 128;
  const H = Math.max(210, (oneLine ? 176 : 181) + items.reduce((sum, i) => sum + i.height, 0));
  canvas.width = W * PX;
  canvas.height = Math.round(H * PX);
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // En-tête
  ctx.drawImage(logo, 10 * PX, 7 * PX, 18.5 * PX * logo.width / logo.height, 18.5 * PX);
  text(site.name.toUpperCase(), 138, 11, { size: 4.6, weight: 800, align: 'right' });
  [site.address, `Téléphone : ${r.contact.phone}`, `WhatsApp : ${r.contact.whatsapp}`].forEach((l, i) => text(l, 138, 16 + i * 4.7, { size: 3.2, align: 'right' }));
  box(10, 29, 128, 11.2, 4, '#0a36c9');
  font(6, 800);
  const [first, second] = ['REÇU DE ', 'PAIEMENT'];
  const start = 74 - (width(first) + width(second)) / 2;
  text(second, start + text(first, start, 36.8, { size: 6, weight: 800, color: '#fff' }), 36.8, { size: 6, weight: 800, color: '#ffd90a' });

  // Client
  const field = (label, value, x, end, y) => {
    const from = x + text(label, x, y, { color: GREY }) + 2.5;
    rule(from, end, y + 1.6);
    if (value) text(value, from + 1, y, { size: 4.05, weight: 600, max: end - from - 1 });
  };
  field('Reçu n°', r.number, 10, 70.5, 48.6);
  field('Date', r.date, 77.5, 138, 48.6);
  field('Reçu de', r.client, 10, 138, 56.6);
  field('Téléphone', r.phone, 10, 70.5, 64.6);
  field('Chambre', r.room, 77.5, 138, 64.6);

  // Prestations
  let y = 71;
  ctx.fillStyle = '#e6eeff';
  ctx.fillRect(10 * PX, y * PX, 128 * PX, 8 * PX);
  text('Désignation', 12.5, y + 5.2, { size: 3.35, weight: 600 });
  text('Montant (GNF)', 135.5, y + 5.2, { size: 3.35, weight: 600, align: 'right' });
  y += 8;
  for (const i of items) {
    i.lines.forEach((l, n) => text(l, 12.5, y + 5.6 + n * 5, { size: 3.8, weight: 600 }));
    i.details.forEach((l, n) => text(l, 12.5, y + 5.4 + i.lines.length * 5 + n * 4.6, { size: 3.2, color: GREY }));
    text(amount(i.amount), 135.5, y + 5.6, { size: 3.8, weight: 600, align: 'right' });
    y += i.height;
    rule(10, 138, y, { color: '#c4d4fa', size: 0.3, dots: false });
  }

  // Total
  y += 3;
  box(10, y, 128, 11.6, 4, '#ffd90a');
  text('Total payé', 15, y + 7.4, { size: 4.6, weight: 800 });
  text(`${amount(total)}\u00a0GNF`, 133, y + 7.9, { size: 6, weight: 800, align: 'right' });
  y += 16.6;
  if (oneLine) text(spelled, 10 + text(intro, 10, y, { size: 3.5 }), y, { size: 3.5, weight: 600 });
  else {
    text(intro, 10, y, { size: 3.5 });
    y += 4.9;
    text(spelled, 10, y, { size: 3.5, weight: 600, max: 128 });
  }

  // Paiement et code QR
  y += 7;
  text('Mode de paiement', 10, y, { color: GREY });
  text(r.payment, 10, y + 6.4, { size: 4.2, weight: 600, max: 41 });
  box(53.5, y + 1.9, 17, 6.6, 3, null, '#0a7a3d');
  text('PAYÉ', 62, y + 6.6, { size: 3.9, weight: 800, color: '#0a7a3d', align: 'center' });
  const qr = qrcode(0, 'M');
  const split = link.indexOf('#1.') + 1;
  qr.addData(link.slice(0, split));
  qr.addData(link.slice(split), 'Alphanumeric');
  qr.make();
  const n = qr.getModuleCount();
  const cell = Math.floor(39 * PX / n);
  const [qx, qy] = [10 * PX, Math.round((y + 11.5) * PX)];
  ctx.fillStyle = NAVY;
  for (let row = 0; row < n; row++) for (let col = 0; col < n; col++) if (qr.isDark(row, col)) ctx.fillRect(qx + col * cell, qy + row * cell, cell, cell);
  const side = n * cell / PX;
  ['Scannez', 'pour voir', 'le reçu', 'en ligne'].forEach((l, i) => text(l, 10 + side + 4, y + 9 + side / 2 + (i - 0.5) * 4, { size: 3, color: GREY }));

  // Signature
  text('Caissier', 77.5, y, { color: GREY });
  text(r.cashier, 77.5, y + 6.2, { size: 4.2, weight: 600, max: 60 });
  ctx.save();
  ctx.translate(82 * PX, (y + 26) * PX);
  ctx.rotate(-6 * Math.PI / 180);
  ctx.font = `400 ${14 * PX}px 'Mr Dafoe', cursive`;
  ctx.fillStyle = '#0a36c9';
  ctx.textAlign = 'left';
  ctx.fillText(r.signature, 0, 0);
  ctx.restore();
  rule(77.5, 138, y + 34);
  text('Signature et cachet', 77.5, y + 38, { size: 3, color: GREY });

  // Pied de page
  rule(10, 138, H - 15.5, { color: '#0a36c9', size: 0.5, dots: false });
  text(`Merci de votre confiance et bon séjour au ${site.name}\u00a0!`, 74, H - 10.8, { size: 3, color: GREY, align: 'center' });
  text(window.location.host, 74, H - 6.6, { size: 3, color: GREY, align: 'center' });

  return { canvas, height: H, qr: { x: 10, y: qy / PX, side } };
}

/* ---------- PDF : l'image de la page, et un code QR sur lequel on peut aussi appuyer ---------- */

export async function toPdf({ canvas, height, qr }, link) {
  const image = new Uint8Array(await (await new Promise((done) => { canvas.toBlob(done, 'image/jpeg', 0.9); })).arrayBuffer());
  const pt = (mm) => (mm * 72 / 25.4).toFixed(2);
  const encode = (s) => new TextEncoder().encode(s);
  const content = `q ${pt(W)} 0 0 ${pt(height)} 0 0 cm /I Do Q`;
  const objects = [
    ['<</Type/Catalog/Pages 2 0 R>>'],
    ['<</Type/Pages/Kids[3 0 R]/Count 1>>'],
    [`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${pt(W)} ${pt(height)}]/Resources<</XObject<</I 5 0 R>>>>/Contents 4 0 R/Annots[6 0 R]>>`],
    [`<</Length ${content.length}>>stream\n${content}\nendstream`],
    [`<</Type/XObject/Subtype/Image/Width ${canvas.width}/Height ${canvas.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${image.length}>>stream\n`, image, '\nendstream'],
    [`<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[${pt(qr.x)} ${pt(height - qr.y - qr.side)} ${pt(qr.x + qr.side)} ${pt(height - qr.y)}]/A<</S/URI/URI(${link})>>>>`],
  ];
  const parts = [encode('%PDF-1.4\n%\u00e2\u00e3\n')];
  let length = parts[0].length;
  const add = (p) => { const bytes = typeof p === 'string' ? encode(p) : p; parts.push(bytes); length += bytes.length; };
  const offsets = objects.map((object, i) => {
    const offset = length;
    [`${i + 1} 0 obj\n`, ...object, '\nendobj\n'].forEach(add);
    return offset;
  });
  const xref = length;
  add(`xref\n0 7\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}trailer<</Size 7/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parts, { type: 'application/pdf' });
}

export const validKey = (code) => /^[\w-]{43}$/.test(code) && fromCode(code).length === 32;
