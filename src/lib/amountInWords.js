/* Montant en toutes lettres : 600000 → « six cent mille francs guinéens ». */
const small = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize',
  'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
const tens = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante', 'quatre-vingt', 'quatre-vingt'];

function below100(n, last) {
  if (n < 20) return small[n];
  const t = Math.floor(n / 10);
  const rest = t === 7 || t === 9 ? n - (t - 1) * 10 : n % 10;
  if (!rest) return tens[t] + (t === 8 && last ? 's' : '');
  return tens[t] + ((rest === 1 || rest === 11) && t < 8 ? ' et ' : '-') + small[rest];
}

/* `last` : « cent » et « quatre-vingt » prennent un s à la fin du nombre, jamais devant « mille ». */
function below1000(n, last) {
  const h = Math.floor(n / 100);
  const rest = n % 100;
  const hundreds = h && `${h > 1 ? `${small[h]} ` : ''}cent${h > 1 && !rest && last ? 's' : ''}`;
  return [hundreds, below100(rest, last)].filter(Boolean).join(' ');
}

export function amountInWords(n) {
  const millions = Math.floor(n / 1e6);
  const thousands = Math.floor(n / 1000) % 1000;
  const rest = n % 1000;
  const text = [
    millions && `${below1000(millions, true)} million${millions > 1 ? 's' : ''}`,
    thousands && (thousands === 1 ? 'mille' : `${below1000(thousands, false)} mille`),
    rest && below1000(rest, true),
  ].filter(Boolean).join(' ') || 'zéro';
  return `${text}${millions && !(n % 1e6) ? ' de' : ''} franc${n > 1 ? 's' : ''} guinéen${n > 1 ? 's' : ''}`;
}
