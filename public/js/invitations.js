const CATALOG = window.INVITATION_CATALOG || [];
const TEXT = {
  fr: {
    title: 'Nos Invitations',
    sub: 'Des faire-part élégants et personnalisés pour chaque occasion',
    names: 'Noms',
    date: 'Date',
    time: 'Heure',
    place: 'Lieu',
    message: 'Message',
    rsvp: 'RSVP',
    full: 'Aperçu plein écran',
    print: 'Imprimer / Télécharger PDF',
    close: 'Fermer',
    empty: 'Aucun modèle pour cette sélection',
    links: 'Liens',
    types: ['Mariages', 'Fiançailles', 'Anniversaires', 'Baby Showers', 'Cérémonies', 'Corporate'],
    kinds: ['Mariage', 'Fiançailles', 'Anniversaire', 'Baby shower', 'Cérémonie', 'Événement']
  },
  en: {
    title: 'Our Invitations',
    sub: 'Elegant, personal stationery for every occasion',
    names: 'Names',
    date: 'Date',
    time: 'Time',
    place: 'Venue',
    message: 'Message',
    rsvp: 'RSVP',
    full: 'Full-screen preview',
    print: 'Print / Download PDF',
    close: 'Close',
    empty: 'No templates for this selection',
    links: 'Links',
    types: ['Weddings', 'Engagements', 'Birthdays', 'Baby Showers', 'Ceremonies', 'Corporate'],
    kinds: ['Wedding', 'Engagement', 'Birthday', 'Baby shower', 'Ceremony', 'Event']
  }
};
const SLUGS = ['mariage', 'fiancailles', 'anniversaire', 'baby-shower', 'ceremonie', 'corporate'];
const ROSE = '<svg viewBox="0 0 80 80" fill="currentColor"><path d="M40 36c-6-2-10-10-5-14 5 2 7 8 5 14z"/><path d="M40 36c6-2 10-10 5-14-5 2-7 8-5 14z"/><path d="M40 36c1-7 9-11 13-6-2 5-7 7-13 6z"/><path d="M40 36c-1 6-9 10-13 5 2-4 7-6 13-5z"/><path d="M40 40c0 8-2 16-2 22" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M28 58c6 2 10-2 12-8M52 58c-6 2-10-2-12-8" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';
const RINGS = '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="30" cy="24" r="12"/><circle cx="50" cy="24" r="12"/></svg>';
const HEART = '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M32 52 C8 36 10 16 24 16 c6 0 8 4 8 4s2-4 8-4c14 0 16 20-8 36z"/></svg>';
const DIAMOND = '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M32 4l12 18H20z" fill="currentColor" opacity=".35"/><path d="M8 24h48L32 60 8 24z"/><path d="M8 24l24-20 24 20M20 24l12 36 12-36"/></svg>';
const STAR = '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M32 8c2 12 8 18 24 24-16 2-22 8-24 24-2-16-8-22-24-24 16-6 22-12 24-24z"/></svg>';
const BALLOON = '<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="28" cy="26" r="12" fill="currentColor" opacity=".8"/><circle cx="50" cy="30" r="10"/><path d="M28 38c0 14 6 22 12 32M50 40c0 12-4 20-12 30"/></svg>';
const CONFETTI = '<svg viewBox="0 0 64 64" fill="currentColor"><rect x="8" y="14" width="8" height="8" transform="rotate(20 12 18)"/><rect x="28" y="8" width="7" height="7"/><rect x="46" y="18" width="8" height="8" transform="rotate(-15 50 22)"/><path d="M14 40l4 6-6 2z"/><path d="M40 34l5 4-4 5z"/></svg>';
const CLOUD = '<svg viewBox="0 0 80 48" fill="currentColor"><ellipse cx="28" cy="28" rx="14" ry="10"/><ellipse cx="44" cy="24" rx="16" ry="12"/><ellipse cx="58" cy="30" rx="12" ry="8"/></svg>';
const MOON = '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M40 8a24 24 0 1 0 16 40 20 20 0 1 1-16-40z"/></svg>';
const FEET = '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M16 44c2-14 8-18 12-8 2 8 0 16-4 18-4 2-8 0-8-10z"/><path d="M36 44c2-14 8-18 12-8 2 8 0 16-4 18-4 2-8 0-8-10z"/></svg>';
const LAUREL = '<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M40 70c-22-10-24-40 0-58 24 18 22 48 0 58z"/><path d="M30 30c-8 2-10 8-6 12M26 44c-8 1-9 8-4 10M50 30c8 2 10 8 6 12M54 44c8 1 9 8 4 10"/></svg>';
const CROSS = '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M32 8v48M18 22h28"/></svg>';
const DOVE = '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 28c12-2 18-10 24-10 8 0 10 8 16 8 8 0 14-6 24-8-10 4-12 10-20 12-6 8-16 10-24 6-6-2-12-2-20 0z"/></svg>';
const OLIVE = '<svg viewBox="0 0 80 64" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 50c16-4 24-20 32-28 8 8 16 24 32 28"/><path d="M24 40c-2-6 2-8 4-4M36 30c-2-6 2-8 4-4M52 36c2-6-2-8-4-4"/></svg>';
const HEX = '<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.4"><polygon points="40,8 66,24 66,56 40,72 14,56 14,24"/></svg>';
const CREST = '<svg viewBox="0 0 64 72" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M32 4l8 12h12l-8 10 4 14-16-8-16 8 4-14-8-10h12z"/><path d="M18 46h28v16H18z"/></svg>';
const ORNAMENT = {
  'classique-dore': [ROSE, HEART],
  'romantique-floral': [ROSE, HEART],
  'moderne-minimaliste': [DIAMOND, ROSE],
  'jardin-enchante': [OLIVE, ROSE],
  'royal-luxe': [CREST, ROSE],
  'promesse-eternelle': [DIAMOND, ROSE],
  'soiree-chic': [STAR, DIAMOND],
  'douceur-pastel': [HEART, STAR],
  'elegance-parisienne': [ROSE, DIAMOND],
  'lumiere-amour': [STAR, HEART],
  'fete-royale': [BALLOON, CONFETTI],
  'anniversaire-chic': [CONFETTI, STAR],
  'garden-party': [BALLOON, ROSE],
  'nuit-etoilee': [STAR, BALLOON],
  'joyeux-classique': [BALLOON, CONFETTI],
  'petit-ange': [CLOUD, STAR],
  'bienvenue-bebe': [FEET, HEART],
  'douceur-celeste': [MOON, STAR],
  'jardin-de-roses': [ROSE, HEART],
  'etoile-filante': [STAR, MOON],
  'sacre-solennel': [CROSS, LAUREL],
  'lumiere-divine': [CROSS, STAR],
  'tradition-noble': [LAUREL, CREST],
  purete: [DOVE, LAUREL],
  harmonie: [OLIVE, LAUREL],
  'business-premium': [HEX, CREST],
  'conference-prestige': [HEX, DIAMOND],
  'gala-elegant': [CREST, HEX],
  'seminaire-moderne': [HEX, DIAMOND],
  'cocktail-corporate': [DIAMOND, HEX]
};

let content = null;
let category = 'mariage';
let selected = 'classique-dore';

function pack() {
  const base = TEXT[getLang()] || TEXT.fr;
  const page = content && content.pages && content.pages.invitations;
  if (!page) return base;
  return {
    ...base,
    title: tx(page.title) || base.title,
    sub: tx(page.sub) || base.sub,
    empty: tx(page.empty) || base.empty,
    full: tx(page.full) || base.full,
    print: tx(page.print) || base.print,
    links: tx(page.links) || base.links
  };
}

function pageInvites() {
  return (content && content.pages && content.pages.invitations) || {};
}

function textOf(value) {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return [value.fr, value.en].filter(Boolean);
}

function activeSample(item) {
  const page = pageInvites();
  const group = item && page.samples && page.samples[item.category];
  const own = item && settings()[item.id] && settings()[item.id].sample;
  const source = group || page.sample || {};
  return {
    names: (own && own.names) || source.names || '',
    date: (own && own.date) || source.date || '',
    time: (own && own.time) || source.time || '',
    place: (own && own.place) || source.place || '',
    message: (own && tx(own.message)) || tx(source.message) || '',
    rsvp: (own && own.rsvp) || source.rsvp || ''
  };
}

function isStock(key, value) {
  const page = pageInvites();
  const rows = [page.sample, ...Object.values(page.samples || {})].filter(Boolean);
  return rows.some((row) => {
    if (key === 'message') {
      const variants = textOf(row.message);
      return Array.isArray(variants) ? variants.includes(value) : variants === value;
    }
    return row[key] === value;
  });
}

function applyStockForm() {
  const next = activeSample(currentItem());
  const form = readForm();
  const fields = { names: '#fldNames', date: '#fldDate', time: '#fldTime', place: '#fldPlace', message: '#fldMessage', rsvp: '#fldRsvp' };
  Object.keys(fields).forEach((key) => {
    if (!form[key] || isStock(key, form[key])) document.querySelector(fields[key]).value = next[key] || '';
  });
}

function settings() {
  const saved = content && content.invitations && content.invitations.items;
  return saved && typeof saved === 'object' ? saved : {};
}

function orderOf(item) {
  const row = settings()[item.id];
  if (row && Number.isFinite(Number(row.order))) return Number(row.order);
  return CATALOG.indexOf(item);
}

function visibleList() {
  return CATALOG.filter((item) => item.category === category && settings()[item.id]?.visible !== false)
    .sort((a, b) => orderOf(a) - orderOf(b));
}

function currentItem() {
  return visibleList().find((item) => item.id === selected) || visibleList()[0] || null;
}

function readForm() {
  return {
    names: document.querySelector('#fldNames').value,
    date: document.querySelector('#fldDate').value,
    time: document.querySelector('#fldTime').value,
    place: document.querySelector('#fldPlace').value,
    message: document.querySelector('#fldMessage').value,
    rsvp: document.querySelector('#fldRsvp').value
  };
}

function formatDate(value) {
  if (!value) return '';
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(getLang() === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

function kindOf(slug) {
  const index = SLUGS.indexOf(slug);
  return index >= 0 ? pack().kinds[index] : '';
}

function monogramLetters(names) {
  const text = String(names || '').trim();
  const pick = (part) => ((String(part).match(/[A-Za-zÀ-ÿ]/) || [''])[0] || '').toUpperCase();
  const couple = text.split(/\s*(?:&|\+| et | and )\s*/i).filter(Boolean);
  if (couple.length >= 2) return `${pick(couple[0])} ${pick(couple[1])}`;
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length >= 2) return `${pick(words[0])} ${pick(words[words.length - 1])}`;
  return pick(text);
}

let nameWasTyped = false;

function paintCard(card, data) {
  const kind = kindOf(card.dataset.category);
  card.querySelectorAll('.kind').forEach((el) => { el.textContent = kind; });
  const letters = card.querySelector('.mono-letters');
  if (letters) letters.textContent = monogramLetters(data.names);
  card.querySelectorAll('.names').forEach((el) => { el.textContent = data.names || '—'; });
  const when = [formatDate(data.date), data.time].filter(Boolean).join('  ·  ');
  card.querySelectorAll('.when').forEach((el) => { el.textContent = when; });
  card.querySelectorAll('.where').forEach((el) => { el.textContent = data.place || ''; });
  card.querySelectorAll('.msg').forEach((el) => { el.textContent = data.message || ''; });
  card.querySelectorAll('.rsvp').forEach((el) => { el.textContent = data.rsvp ? `RSVP  ·  ${data.rsvp}` : ''; });
  const big = card.closest('#preview') || card.closest('#invFull');
  if (big) card.classList.toggle('is-open', nameWasTyped && String(data.names || '').trim().length > 0);
}

let dressCount = 0;

function goldDefs(id) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6DE"/><stop offset="0.4" stop-color="#E4C27A"/><stop offset="1" stop-color="#8C5A2A"/></linearGradient>`;
}

function flourish() {
  return `<path d="M34 34c30 0 46 20 70 18-22 4-30 24-16 40 18-16 40-12 54 2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M34 34c0 30 20 46 18 70 4-22 24-30 40-16-16 18-12 40 2 54" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M86 30c10 4 14 12 8 18-8-2-14-2-18 2 4-8 4-16 10-20z" fill="currentColor"/><path d="M30 86c4 10 12 14 18 8-2-8-2-14 2-18-8 4-16 4-20 10z" fill="currentColor"/>`;
}

function laceRow() {
  let marks = '';
  for (let x = 48; x <= 690; x += 42) {
    marks += `<g transform="translate(${x} 986)"><path d="M0 8C8-8 16-6 14 4 8 2 4 4 0 8z" fill="currentColor"/><path d="M0 8C-8-8-16-6-14 4-8 2-4 4 0 8z" fill="currentColor" opacity=".75"/><path d="M0 8c2 8 2 14 0 18" fill="none" stroke="currentColor" stroke-width="1"/></g>`;
  }
  return marks;
}

function plateSvg() {
  return `<svg class="plate" viewBox="0 0 740 1050" preserveAspectRatio="none"><rect x="36" y="36" width="668" height="978" fill="none" stroke="#2a2a2a" stroke-width="1.6"/><rect x="48" y="48" width="644" height="954" fill="none" stroke="#2a2a2a" stroke-width="0.7"/></svg>`;
}

function shade(id, colors) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${colors[0]}"/><stop offset="0.45" stop-color="${colors[1]}"/><stop offset="1" stop-color="${colors[2]}"/></linearGradient>`;
}

function ribbonTone(slug) {
  if (slug === 'fiancailles') return ['#fff7f8', '#f3c9d2', '#d7a3ae'];
  if (slug === 'anniversaire') return ['#fff6de', '#e4c27a', '#b68a45'];
  if (slug === 'baby-shower') return ['#f7fbf9', '#d5ebe3', '#9ec7b8'];
  if (slug === 'ceremonie') return ['#fbf8f2', '#e6d3b0', '#c4a574'];
  if (slug === 'corporate') return ['#f4f6f8', '#c9d2dc', '#7d8b99'];
  return ['#ffffff', '#f3f3f3', '#d0d0d0'];
}

function bowSvg(id, colors) {
  const light = colors[0];
  const mid = colors[1];
  const dark = colors[2];
  return `<svg class="bow" viewBox="0 0 640 250"><defs><linearGradient id="${id}L" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${light}"/><stop offset="0.28" stop-color="${mid}"/><stop offset="0.72" stop-color="${dark}"/><stop offset="1" stop-color="${mid}"/></linearGradient><linearGradient id="${id}R" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${light}"/><stop offset="0.3" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></linearGradient><linearGradient id="${id}K" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${light}"/><stop offset="0.45" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs><path d="M308 118C268 36 70 28 34 104C16 146 78 186 168 176C230 168 280 146 308 126Z" fill="url(#${id}L)"/><path d="M300 116C230 58 96 58 58 108C130 78 220 86 300 116Z" fill="${light}" opacity=".62"/><path d="M304 128C214 162 110 184 64 150C150 188 240 160 304 128Z" fill="${dark}" opacity=".38"/><path d="M332 118C372 36 570 28 606 104C624 146 562 186 472 176C410 168 360 146 332 126Z" fill="url(#${id}R)"/><path d="M340 116C410 58 544 58 582 108C510 78 420 86 340 116Z" fill="${light}" opacity=".62"/><path d="M336 128C426 162 530 184 576 150C490 188 400 160 336 128Z" fill="${dark}" opacity=".38"/><path d="M300 132L168 236L214 196L248 232L292 146Z" fill="url(#${id}L)"/><path d="M292 140L214 214L236 196L292 140Z" fill="${light}" opacity=".45"/><path d="M340 132L472 236L426 196L392 232L348 146Z" fill="url(#${id}R)"/><path d="M348 140L426 214L404 196L348 140Z" fill="${dark}" opacity=".28"/><path d="M292 92h56l-8 64h-40z" fill="url(#${id}K)"/><path d="M312 96h16v56h-16z" fill="${light}" opacity=".55"/></svg>`;
}

function ribbonSvg(id, colors) {
  const light = colors[0];
  const mid = colors[1];
  const dark = colors[2];
  return `<svg class="ribbon" viewBox="0 0 740 80" preserveAspectRatio="none"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dark}"/><stop offset="0.16" stop-color="${mid}"/><stop offset="0.4" stop-color="${light}"/><stop offset="0.58" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs><rect x="0" y="22" width="740" height="36" fill="url(#${id})"/></svg>`;
}

function monogramSvg(color) {
  const leaf = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0c4-20 14-28 22-16-8 4-16 12-22 16z" fill="${color}"/></g>`;
  const spots = [[34, 78, -70], [46, 52, -35], [58, 32, -8], [102, 32, 8], [114, 52, 35], [126, 78, 70]];
  return `<svg class="mono" viewBox="0 0 160 110">${spots.map((s) => leaf(s[0], s[1], s[2])).join('')}<text x="80" y="72" text-anchor="middle"></text></svg>`;
}

function wreathSvg() {
  let leaves = '';
  for (let i = 0; i < 18; i += 1) {
    const angle = (i / 18) * Math.PI * 2;
    const x = 60 + Math.cos(angle) * 36;
    const y = 60 + Math.sin(angle) * 36;
    const turn = (angle * 180) / Math.PI + 80;
    leaves += `<g transform="rotate(${turn.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"><path d="M${x.toFixed(1)} ${(y - 14).toFixed(1)}c5 6 6 12 0 16-6-4-5-10 0-16z" fill="currentColor" opacity="${i % 2 ? 0.95 : 0.55}"/></g>`;
  }
  let rose = '';
  for (let p = 0; p < 8; p += 1) rose += `<g transform="rotate(${p * 45} 60 60)"><path d="M60 58c3-8 1-14 0-16-1 2-3 8 0 16z" fill="currentColor"/></g>`;
  return `<svg class="wreath" viewBox="0 0 120 120">${leaves}${rose}</svg>`;
}

function balloonSvg() {
  return `<svg class="bunch" viewBox="0 0 180 200"><ellipse cx="52" cy="52" rx="32" ry="40" fill="#8C3A4A"/><ellipse cx="112" cy="64" rx="30" ry="38" fill="#C9A96E"/><ellipse cx="82" cy="44" rx="26" ry="34" fill="#C45C26"/><path d="M52 92c2 40 22 70 38 96M112 102c-4 36-18 64-30 86M82 78c2 46 4 78 8 110" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M70 188h24" stroke="currentColor" stroke-width="3"/></svg>`;
}

function cloudSvg() {
  return `<svg class="clouds" viewBox="0 0 220 80"><ellipse cx="46" cy="48" rx="28" ry="16" fill="currentColor" opacity=".35"/><ellipse cx="78" cy="40" rx="26" ry="18" fill="currentColor" opacity=".55"/><ellipse cx="150" cy="46" rx="30" ry="16" fill="currentColor" opacity=".4"/><ellipse cx="112" cy="36" rx="22" ry="14" fill="currentColor" opacity=".7"/></svg>`;
}

function laurelSvg() {
  return `<svg class="wreath" viewBox="0 0 140 90"><path d="M70 78C28 70 18 36 40 16" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M70 78C112 70 122 36 100 16" fill="none" stroke="currentColor" stroke-width="1.4"/>${[0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="${28 + i * 8}" cy="${58 - i * 7}" rx="8" ry="3.2" transform="rotate(${-40 + i * 6} ${28 + i * 8} ${58 - i * 7})" fill="currentColor" opacity=".75"/><ellipse cx="${112 - i * 8}" cy="${58 - i * 7}" rx="8" ry="3.2" transform="rotate(${40 - i * 6} ${112 - i * 8} ${58 - i * 7})" fill="currentColor" opacity=".75"/>`).join('')}</svg>`;
}

function medallionSvg(id) {
  return `<svg class="medal" viewBox="0 0 120 120"><defs>${goldDefs(id)}</defs><polygon points="60,8 104,34 104,86 60,112 16,86 16,34" fill="none" stroke="url(#${id})" stroke-width="3"/><polygon points="60,22 90,40 90,80 60,98 30,80 30,40" fill="none" stroke="currentColor" stroke-width="1"/><path d="M60 46l8 14-8 14-8-14z" fill="url(#${id})"/></svg>`;
}

function topSprig() {
  const leaf = (x, y, rot) => `<g transform="rotate(${rot} ${x} ${y})"><path d="M${x} ${y}c8-14 14-16 16-10-8 2-12 6-16 10z" fill="currentColor"/></g>`;
  const spots = [[46, 34, -50], [68, 24, -24], [90, 18, -8], [110, 18, 8], [132, 24, 24], [154, 34, 50]];
  return `<svg class="sprig" viewBox="0 0 200 70">${spots.map((s) => leaf(s[0], s[1], s[2])).join('')}<path d="M36 40C70 58 130 58 164 40" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>`;
}

const LOOKS = ['lace', 'cartouche', 'blush', 'pocket', 'arch', 'vignette'];
const PAPERS = { lace: '#FFFEFB', cartouche: '#FFFFFF', blush: '#FFF4F6', pocket: '#FBF7F1', arch: '#F7F3EA', vignette: '#F4E7D4' };

function foilOf(slug) {
  if (slug === 'fiancailles') return { foil: '#B76E79', ink: '#5C3340', silk: ['#FFF1F3', '#F0C2CB', '#C48996'] };
  if (slug === 'anniversaire') return { foil: '#8C5A2A', ink: '#4A2C24', silk: ['#FFF3D6', '#E2B15A', '#8C5A2A'] };
  if (slug === 'baby-shower') return { foil: '#6E8F86', ink: '#3E4A44', silk: ['#F4FBF7', '#C5E0D4', '#7FA392'] };
  if (slug === 'ceremonie') return { foil: '#8A6A3B', ink: '#2C241C', silk: ['#F8F1E3', '#D9C09A', '#8A6A3B'] };
  if (slug === 'corporate') return { foil: '#8A7348', ink: '#1C2430', silk: ['#F8F1DE', '#D4C4A0', '#8A7348'] };
  return { foil: '#B8894A', ink: '#3A2A22', silk: ['#FFF6DE', '#E4C27A', '#A56B32'] };
}

function lookOf(item) {
  const mates = CATALOG.filter((row) => row.category === item.category);
  const index = mates.findIndex((row) => row.id === item.id);
  return LOOKS[(index < 0 ? 0 : index) % LOOKS.length];
}

function crestSvg(color) {
  let leaves = '';
  for (let i = 0; i < 16; i += 1) {
    const angle = (i / 16) * Math.PI * 2;
    const x = 60 + Math.cos(angle) * 34;
    const y = 58 + Math.sin(angle) * 30;
    const turn = (angle * 180) / Math.PI + 90;
    leaves += `<g transform="rotate(${turn.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"><path d="M${x.toFixed(1)} ${(y - 16).toFixed(1)}c6 7 7 13 0 18-7-5-6-11 0-18z" fill="${color}" opacity="${i % 2 ? 0.95 : 0.45}"/></g>`;
  }
  return `<svg class="crest" viewBox="0 0 120 120">${leaves}<path d="M60 34c8 10 8 22 0 32-8-10-8-22 0-32z" fill="${color}" opacity=".8"/></svg>`;
}

function leafCut(x, y, rot, s, color) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0C10-22 26-26 28-8 16-2 8 6 0 0z" fill="none" stroke="${color}" stroke-width="1.15"/><path d="M2-2C8-16 16-18 18-8" fill="none" stroke="${color}" stroke-width=".6"/></g>`;
}

function laceBand(color) {
  const spots = [[40, 78, -40, 1.1], [92, 96, 20, 0.9], [150, 70, -10, 1.2], [210, 100, 35, 1], [270, 64, -25, 1.15], [330, 92, 15, 0.95], [390, 68, -30, 1.2], [450, 98, 28, 1], [510, 72, -8, 1.1], [570, 96, 40, 0.9], [630, 66, -18, 1.15], [690, 90, 12, 1], [70, 40, 50, 0.8], [180, 36, -50, 0.75], [300, 32, 20, 0.7], [430, 38, -35, 0.8], [560, 34, 45, 0.75], [660, 42, -20, 0.7]];
  const marks = spots.map((s) => leafCut(s[0], s[1], s[2], s[3], color)).join('');
  return `<svg class="lace" viewBox="0 0 740 140" preserveAspectRatio="none">${marks}<path d="M20 118C80 96 140 128 200 108C270 84 330 124 400 100C480 74 540 122 620 98C670 84 710 110 730 96" fill="none" stroke="${color}" stroke-width="1"/></svg>`;
}

function cartoucheSvg(color) {
  const outer = 'M370 28C470 18 540 62 600 74C655 36 708 68 714 132C730 210 692 262 712 352C742 470 712 548 712 660C712 790 746 878 704 962C668 1030 590 1022 524 1036C450 1058 290 1058 216 1036C150 1022 72 1030 36 962C-6 878 28 790 28 660C28 548 -2 470 28 352C48 262 10 210 26 132C32 68 85 36 140 74C200 62 270 18 370 28Z';
  const inner = 'M370 62C458 54 518 90 568 100C612 70 654 94 660 146C672 210 644 252 660 328C684 430 660 496 660 592C660 700 686 772 654 840C626 894 564 888 510 898C448 914 292 914 230 898C176 888 114 894 86 840C54 772 80 700 80 592C80 496 56 430 80 328C96 252 68 210 80 146C86 94 128 70 172 100C222 90 282 54 370 62Z';
  const curl = `<path d="M0 34C20 32 34 18 34 0" fill="none" stroke="${color}" stroke-width="2.1" stroke-linecap="round"/><path d="M8 40C24 30 34 18 40 4" fill="none" stroke="${color}" stroke-width="1.1" stroke-linecap="round"/>`;
  return `<svg class="plate" viewBox="0 0 740 1050" preserveAspectRatio="none"><path d="${outer}" fill="none" stroke="${color}" stroke-width="2.3"/><path d="${inner}" fill="none" stroke="${color}" stroke-width=".85"/><g transform="translate(78 70)">${curl}</g><g transform="translate(662 70) scale(-1 1)">${curl}</g><g transform="translate(78 980) scale(1 -1)">${curl}</g><g transform="translate(662 980) scale(-1 -1)">${curl}</g></svg>`;
}

function archSvg(color) {
  return `<svg class="plate" viewBox="0 0 740 1050" preserveAspectRatio="none"><path d="M96 990V360C96 150 210 78 370 78s274 72 274 282v630" fill="none" stroke="${color}" stroke-width="2.2"/><path d="M118 990V372C118 176 222 104 370 104s252 72 252 268v618" fill="none" stroke="${color}" stroke-width=".8"/></svg>`;
}

function pocketSvg(color) {
  let edge = '';
  for (let i = 0; i < 18; i += 1) {
    const y = 40 + i * 56;
    edge += `<path d="M18 ${y}c16-10 16-28 0-38M722 ${y}c-16-10-16-28 0-38" fill="none" stroke="${color}" stroke-width="1.2"/>`;
  }
  return `<svg class="plate" viewBox="0 0 740 1050" preserveAspectRatio="none"><rect x="46" y="46" width="648" height="958" fill="none" stroke="${color}" stroke-width="1.15"/><rect x="62" y="62" width="616" height="926" fill="none" stroke="${color}" stroke-width=".55"/>${edge}</svg>`;
}

function vignetteSvg(color) {
  const corner = `<path d="M8 70C40 62 58 40 62 8" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round"/><path d="M18 78c10-28 8-46 2-62" fill="none" stroke="${color}" stroke-width="1.1"/><path d="M70 18c-6 16-18 24-40 28" fill="${color}" opacity=".55"/>`;
  return `<svg class="plate" viewBox="0 0 740 1050" preserveAspectRatio="none"><g transform="translate(36 36)">${corner}</g><g transform="translate(704 36) scale(-1 1)">${corner}</g><g transform="translate(36 1014) scale(1 -1)">${corner}</g><g transform="translate(704 1014) scale(-1 -1)">${corner}</g><path d="M150 150h440M150 900h440" stroke="${color}" stroke-width=".7"/></svg>`;
}

function suite(item) {
  const id = `silk${dressCount += 1}`;
  const tone = foilOf(item.category);
  const look = lookOf(item);
  if (look === 'lace') return `${ribbonSvg(`${id}r`, tone.silk)}${bowSvg(id, tone.silk)}${laceBand(tone.foil)}`;
  if (look === 'cartouche') return cartoucheSvg(tone.foil);
  if (look === 'blush') return `${bowSvg(id, tone.silk)}`;
  if (look === 'pocket') return `${pocketSvg(tone.foil)}${bowSvg(id, tone.silk)}`;
  if (look === 'arch') return `${archSvg(tone.foil)}${bowSvg(id, tone.silk)}`;
  return vignetteSvg(tone.foil);
}

function roseMark(color, x, y, scale, rot) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})" fill="${color}"><path d="M0 2C7-7 9-15 2-16-3-8-2-2 0 2z"/><path d="M0 2C-7-7-9-15-2-16 3-8 2-2 0 2z"/><path d="M0 1C8 3 13 9 8 13-2 8-4 4 0 1z"/><path d="M0 1C-8 3-13 9-8 13 2 8 4 4 0 1z"/><path d="M0 3c1.6 1.4 1.6 4 0 6-1.6-2-1.6-4.6 0-6z" opacity=".8"/><path d="M-16 16C-6 14-2 10 0 6-8 10-12 12-16 16z"/><path d="M16 16C6 14 2 10 0 6 8 10 12 12 16 16z"/></g>`;
}

function bloomSvg(color, spots) {
  return `<svg class="flor" viewBox="0 0 740 1050">${spots.map((spot) => roseMark(color, spot[0], spot[1], spot[2], spot[3])).join('')}</svg>`;
}

function sparkSvg(color, spots) {
  return `<svg class="flor" viewBox="0 0 740 1050">${spots.map((spot) => `<path d="M${spot[0]} ${spot[1] - spot[2]}c${spot[2] * 0.35} ${spot[2] * 0.65} ${spot[2] * 0.65} ${spot[2] * 0.35} ${spot[2]} ${spot[2]}-${spot[2] * 0.35} ${spot[2] * 0.35}-${spot[2] * 0.65} ${spot[2] * 0.65}-${spot[2]} ${spot[2]} ${spot[2] * 0.35}-${spot[2] * 0.65} ${spot[2] * 0.65}-${spot[2] * 0.35} ${spot[2]}-${spot[2]}-${spot[2] * 0.35}-${spot[2] * 0.35}-${spot[2] * 0.65}-${spot[2] * 0.65}-${spot[2]}-${spot[2]}z" fill="${color}"/>`).join('')}</svg>`;
}

function confettiSvg() {
  const bits = [[70, 80, '#c45c6a', -18], [160, 140, '#e2b657', 24], [640, 90, '#7d8a62', 12], [690, 180, '#c97b8a', -30], [80, 920, '#e2b657', 16], [200, 980, '#c45c6a', -12], [560, 940, '#7d8a62', 28], [680, 900, '#e2b657', -8]];
  return `<svg class="flor" viewBox="0 0 740 1050">${bits.map((bit) => `<rect x="${bit[0]}" y="${bit[1]}" width="18" height="8" rx="1" fill="${bit[2]}" transform="rotate(${bit[3]} ${bit[0]} ${bit[1]})"/>`).join('')}</svg>`;
}

function cakeSvg(color) {
  return `<svg class="flor" viewBox="0 0 740 1050"><g transform="translate(318 78)"><path d="M28 4c8 12 8 18 0 26-8-8-8-14 0-26z" fill="#e7b3c2"/><path d="M8 36h64v28H8z" fill="${color}"/><path d="M0 64h80v24H0z" fill="${color}" opacity=".82"/></g></svg>`;
}

function cloudSvgSoft(color) {
  return `<svg class="flor" viewBox="0 0 740 1050"><g fill="${color}"><ellipse cx="120" cy="110" rx="54" ry="24" opacity=".55"/><ellipse cx="168" cy="98" rx="40" ry="22" opacity=".7"/><ellipse cx="600" cy="140" rx="58" ry="22" opacity=".45"/><path d="M370 86c18-28 46-28 52 0-16 6-28 4-52 0z" fill="${color}"/></g></svg>`;
}

function oliveSvg(color) {
  return `<svg class="flor" viewBox="0 0 740 1050"><path d="M70 180C40 360 48 620 90 860" fill="none" stroke="${color}" stroke-width="1.6"/><path d="M670 180C700 360 692 620 650 860" fill="none" stroke="${color}" stroke-width="1.6"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<ellipse cx="${58 + (i % 2) * 16}" cy="${240 + i * 86}" rx="16" ry="7" transform="rotate(${-40 + (i % 2) * 20} ${58} ${240 + i * 86})" fill="${color}" opacity=".8"/><ellipse cx="${682 - (i % 2) * 16}" cy="${240 + i * 86}" rx="16" ry="7" transform="rotate(${40 - (i % 2) * 20} ${682} ${240 + i * 86})" fill="${color}" opacity=".8"/>`).join('')}</svg>`;
}

function geoSvg(color) {
  return `<svg class="flor" viewBox="0 0 740 1050" preserveAspectRatio="none"><path d="M48 48h120M48 48v120M692 48h-120M692 48v120M48 1002h120M48 1002v-120M692 1002h-120M692 1002v-120" fill="none" stroke="${color}" stroke-width="1.4"/><path d="M370 70l18 32h-36zM370 980l18-32h-36z" fill="${color}"/></svg>`;
}

function doubleFrame(color) {
  return `<svg class="plate" viewBox="0 0 740 1050" preserveAspectRatio="none"><rect x="32" y="32" width="676" height="986" fill="none" stroke="${color}" stroke-width="1.5"/><rect x="44" y="44" width="652" height="962" fill="none" stroke="${color}" stroke-width=".7"/></svg>`;
}

function ornaments(item) {
  const gold = '#b8860b';
  const blush = '#b76e79';
  const flower = '#c47b84';
  const corners = [[78, 96, 1.35, -18], [662, 96, 1.35, 18], [78, 960, 1.2, 200], [662, 960, 1.2, 160]];
  const top = [[150, 78, 1.1, -10], [250, 58, 1.25, 8], [370, 48, 1.4, 0], [490, 58, 1.25, -8], [590, 78, 1.1, 10]];
  const sides = [[54, 280, 1.05, -70], [54, 460, 1.15, -80], [54, 640, 1.05, -60], [686, 280, 1.05, 70], [686, 460, 1.15, 80], [686, 640, 1.05, 60]];
  const bottom = [[220, 980, 1.2, 190], [310, 1000, 1.35, 180], [430, 1000, 1.35, 170], [520, 980, 1.2, 160]];
  const sparks = [[120, 160, 7], [620, 150, 8], [90, 420, 5], [660, 480, 6], [180, 900, 7], [560, 920, 5]];
  const set = {
    'classique-dore': doubleFrame(gold) + bloomSvg(flower, corners),
    'romantique-floral': bloomSvg('#a85a68', top) + bloomSvg('#d7a3ae', bottom),
    'moderne-minimaliste': doubleFrame(gold) + bloomSvg('#8d9a72', sides),
    'jardin-enchante': bloomSvg('#6e8f62', bottom.concat(top.slice(1, 4))),
    'royal-luxe': doubleFrame(gold) + vignetteSvg(gold) + bloomSvg('#b76e56', corners),
    'promesse-eternelle': doubleFrame(blush) + bloomSvg(blush, corners) + sparkSvg('#e7c2a0', sparks),
    'soiree-chic': archSvg(blush) + bloomSvg('#c48996', top),
    'douceur-pastel': bloomSvg('#d7a3ae', sides) + sparkSvg('#f0c2cb', sparks),
    'elegance-parisienne': cartoucheSvg(blush) + bloomSvg('#b76e79', bottom),
    'lumiere-amour': doubleFrame('#c9a06a') + bloomSvg(blush, top) + sparkSvg('#f3d2a4', sparks),
    'fete-royale': confettiSvg() + bloomSvg('#c45c6a', corners),
    'anniversaire-chic': cakeSvg('#c97b8a') + confettiSvg() + doubleFrame('#b8860b'),
    'garden-party': confettiSvg() + bloomSvg('#7d8a62', bottom) + bloomSvg('#c97b8a', top),
    'nuit-etoilee': sparkSvg('#e2b657', sparks.concat([[370, 80, 10], [300, 140, 6], [440, 130, 5]])) + cloudSvgSoft('#9bb0c9'),
    'joyeux-classique': confettiSvg() + doubleFrame('#c45c6a') + bloomSvg('#e2b657', corners),
    'petit-ange': cloudSvgSoft('#9ec7b8') + sparkSvg('#f4e7c5', sparks),
    'bienvenue-bebe': cloudSvgSoft('#f0c8b0') + bloomSvg('#e7b7ae', bottom),
    'douceur-celeste': cloudSvgSoft('#c9b7d8') + sparkSvg('#efe6c8', sparks),
    'jardin-de-roses': bloomSvg('#e4a0b0', corners) + bloomSvg('#f0c2cb', bottom),
    'etoile-filante': cloudSvgSoft('#b7cbe0') + sparkSvg('#f4e7c5', sparks),
    'sacre-solennel': oliveSvg('#d7c39a') + doubleFrame('#c4a574'),
    'lumiere-divine': oliveSvg('#8a6a3b') + doubleFrame('#b8860b'),
    'tradition-noble': vignetteSvg('#e6d3b0') + doubleFrame('#e6d3b0') + oliveSvg('#c4a574'),
    purete: oliveSvg('#d5e0d2') + archSvg('#c4a574'),
    harmonie: oliveSvg('#9aaf8a') + doubleFrame('#8a6a3b'),
    'business-premium': geoSvg('#c9a96e') + doubleFrame('#c9a96e'),
    'conference-prestige': geoSvg('#c9a96e'),
    'gala-elegant': vignetteSvg('#c9a96e') + doubleFrame('#c9a96e'),
    'seminaire-moderne': geoSvg('#d4c4a0') + doubleFrame('#d4c4a0'),
    'cocktail-corporate': archSvg('#c9a96e') + geoSvg('#c9a96e')
  };
  return set[item.id] || '';
}

function buildCard(item, data) {
  const card = document.createElement('article');
  card.className = `invite t-${item.id}`;
  card.dataset.category = item.category;
  const accent = settings()[item.id] && settings()[item.id].accent;
  if (accent && accent !== '#D4A574') card.style.setProperty('--accent', accent);
  card.innerHTML = `<div class="orn" aria-hidden="true">${ornaments(item)}</div><div class="sheet"><p class="kind"></p><h2 class="names"></h2><div class="rule" aria-hidden="true"><span></span></div><p class="when"></p><p class="where"></p><p class="rsvp"></p></div>`;
  paintCard(card, data);
  return card;
}

function live() {
  const data = readForm();
  document.querySelectorAll('.invite').forEach((card) => paintCard(card, data));
}

function drawPreview() {
  const item = currentItem();
  const preview = document.querySelector('#preview');
  const work = document.querySelector('#invWork');
  const empty = document.querySelector('#invEmpty');
  preview.replaceChildren();
  if (!item) {
    work.hidden = true;
    empty.hidden = false;
    empty.textContent = pack().empty;
    return;
  }
  selected = item.id;
  work.hidden = false;
  empty.hidden = true;
  preview.append(buildCard(item, readForm()));
  const full = document.querySelector('#invFull');
  if (!full.hidden) document.querySelector('#fullSheet').replaceChildren(buildCard(item, readForm()));
}

function drawThumbs() {
  const wrap = document.querySelector('#invThumbs');
  wrap.replaceChildren();
  visibleList().forEach((item) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = item.id === selected ? 'inv-thumb is-on' : 'inv-thumb';
    const scale = document.createElement('div');
    scale.className = 'inv-scale';
    scale.append(buildCard(item, readForm()));
    const name = document.createElement('span');
    name.textContent = item.name;
    button.append(scale, name);
    button.addEventListener('click', () => {
      selected = item.id;
      document.querySelectorAll('.inv-thumb').forEach((node) => node.classList.toggle('is-on', node === button));
      const stage = document.querySelector('.inv-stage');
      stage.classList.add('is-fading');
      setTimeout(() => {
        drawPreview();
        stage.classList.remove('is-fading');
      }, 140);
    });
    wrap.append(button);
  });
}

function drawTabs() {
  const tabs = document.querySelector('#invTabs');
  tabs.replaceChildren();
  SLUGS.forEach((slug, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = pack().types[index];
    button.setAttribute('aria-pressed', slug === category ? 'true' : 'false');
    button.addEventListener('click', () => {
      if (category === slug) return;
      category = slug;
      selected = (CATALOG.find((item) => item.category === slug && settings()[item.id]?.visible !== false) || {}).id || '';
      applyStockForm();
      const stage = document.querySelector('.inv-stage');
      stage.classList.add('is-fading');
      setTimeout(() => {
        drawTabs();
        drawThumbs();
        drawPreview();
        stage.classList.remove('is-fading');
      }, 140);
    });
    tabs.append(button);
  });
}

function paintPage() {
  rememberContent(content);
  applyStockForm();
  const text = pack();
  document.querySelector('#invTitle').textContent = text.title;
  document.querySelector('#invSub').textContent = text.sub;
  document.querySelector('#labNames').textContent = text.names;
  document.querySelector('#labDate').textContent = text.date;
  document.querySelector('#labTime').textContent = text.time;
  document.querySelector('#labPlace').textContent = text.place;
  document.querySelector('#labMessage').textContent = text.message;
  document.querySelector('#labRsvp').textContent = text.rsvp;
  document.querySelector('#fullBtn').textContent = text.full;
  document.querySelector('#printBtn').textContent = text.print;
  document.querySelector('#fullClose').setAttribute('aria-label', text.close);
  document.querySelector('#footLinksLabel').textContent = text.links;
  live();
  drawTabs();
}

function paintFoot() {
  const home = content.home || {};
  document.querySelector('#footTag').textContent = tx(home.tagline) || '';
  document.querySelector('#footDesc').textContent = tx(home.description) || '';
  const contact = content.contact || {};
  document.querySelector('#footPhone').textContent = contact.phone || '';
  document.querySelector('#footEmail').textContent = contact.email || '';
  document.querySelector('#footAddress').textContent = tx(contact.address);
  const socials = document.querySelector('#socials');
  socials.replaceChildren();
  (content.social || []).forEach((item) => {
    if (!item.url) return;
    const link = document.createElement('a');
    link.className = 'soc';
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', item.network || 'social');
    link.textContent = item.network || '';
    socials.append(link);
  });
}

function iconify() {
  document.querySelectorAll('#socials a').forEach((link) => {
    const network = link.getAttribute('aria-label');
    link.textContent = '';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const shapes = {
      instagram: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm8 2H8a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3zm-4 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm4.6-.9a1 1 0 1 1-1 1 1 1 0 0 1 1-1z',
      tiktok: 'M14 4c.6 2.4 2 3.8 4.2 4.2v2.4c-1.4 0-2.7-.4-4.2-1.2v6.2a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .8.1v2.5a3.1 3.1 0 1 0 2.2 3V4z'
    };
    path.setAttribute('d', shapes[network] || shapes.instagram);
    path.setAttribute('fill', 'currentColor');
    svg.append(path);
    link.append(svg);
  });
}

async function start() {
  await window.ellyI18n;
  content = await loadContent();
  const sample = activeSample(currentItem());
  document.querySelector('#fldNames').value = sample.names;
  document.querySelector('#fldDate').value = sample.date;
  document.querySelector('#fldTime').value = sample.time;
  document.querySelector('#fldPlace').value = sample.place;
  document.querySelector('#fldMessage').value = sample.message;
  document.querySelector('#fldRsvp').value = sample.rsvp;
  document.querySelector('#invForm').addEventListener('input', (event) => {
    if (event.target && event.target.id === 'fldNames') nameWasTyped = true;
    live();
  });
  document.querySelector('#fullBtn').addEventListener('click', () => {
    const item = currentItem();
    if (!item) return;
    document.querySelector('#fullSheet').replaceChildren(buildCard(item, readForm()));
    document.querySelector('#invFull').hidden = false;
  });
  document.querySelector('#fullClose').addEventListener('click', () => { document.querySelector('#invFull').hidden = true; });
  document.querySelector('#printBtn').addEventListener('click', () => window.print());
  bindLang(() => { paintPage(); paintFoot(); iconify(); });
  paintPage();
  paintFoot();
  iconify();
  drawThumbs();
  drawPreview();
}

start();
