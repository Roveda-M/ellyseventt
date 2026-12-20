const TEXT = {
  fr: {
    title: 'Notre Galerie',
    sub: 'Découvrez nos créations les plus prestigieuses',
    all: 'Tous',
    empty: 'Aucune photo pour cette sélection',
    videos: 'Nos Vidéos',
    ctaTitle: 'Vous aimez ce que vous voyez ?',
    ctaText: 'Contactez-nous pour créer votre propre événement',
    ctaBtn: 'Demander un devis',
    links: 'Liens',
    close: 'Fermer',
    prev: 'Précédente',
    next: 'Suivante',
    types: ['Mariages', 'Fiançailles', 'Anniversaires', 'Baby Showers', 'Cérémonies', 'Corporate'],
    films: ['Salle fleurie', 'Table de réception', 'Arche florale', 'Ballons de fête']
  },
  en: {
    title: 'Our Gallery',
    sub: 'Discover our most prestigious creations',
    all: 'All',
    empty: 'No photos for this selection',
    videos: 'Our Videos',
    ctaTitle: 'Do you like what you see?',
    ctaText: 'Contact us to create your own event',
    ctaBtn: 'Request a quote',
    links: 'Links',
    close: 'Close',
    prev: 'Previous',
    next: 'Next',
    types: ['Weddings', 'Engagements', 'Birthdays', 'Baby Showers', 'Ceremonies', 'Corporate'],
    films: ['Flower-filled hall', 'Reception table', 'Floral arch', 'Party balloons']
  }
};
const SLUGS = ['mariage', 'fiancailles', 'anniversaire', 'baby-shower', 'ceremonie', 'corporate'];

function text() {
  const base = TEXT[getLang()] || TEXT.fr;
  const page = content && content.pages && content.pages.gallery;
  if (!page) return base;
  return {
    ...base,
    title: tx(page.title) || base.title,
    sub: tx(page.sub) || base.sub,
    empty: tx(page.empty) || base.empty,
    videos: tx(page.videos) || base.videos,
    ctaTitle: tx(page.ctaTitle) || base.ctaTitle,
    ctaText: tx(page.ctaText) || base.ctaText,
    ctaBtn: tx(page.ctaBtn) || base.ctaBtn,
    links: tx(page.links) || base.links
  };
}

function months() {
  const list = t('months');
  return Array.isArray(list) && list.length === 12 ? list : TEXT.fr && ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
}

function typeName(slug) {
  const index = SLUGS.indexOf(slug);
  return index >= 0 ? text().types[index] : (slug || '');
}

const PLACEHOLDERS = [
  ['https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&q=80', 'Salle de réception', 'mariage', '2024', '3'],
  ['https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&q=80', 'Table de mariage', 'mariage', '2024', '6'],
  ['https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900&q=80', 'Composition florale', 'mariage', '2025', '3'],
  ['https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=900&q=80', 'Lumières de salle', 'mariage', '2025', '9'],
  ['https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=900&q=80', 'Fleurs de fiançailles', 'fiancailles', '2024', '2'],
  ['https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=900&q=80', 'Bouquet', 'fiancailles', '2025', '5'],
  ['https://images.unsplash.com/photo-1563292749-0e070ca58b29?w=900&q=80', 'Verres et fleurs', 'fiancailles', '2026', '1'],
  ['https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&q=80', 'Ballons d’anniversaire', 'anniversaire', '2024', '10'],
  ['https://images.unsplash.com/photo-1478146059778-26028b07395a?w=900&q=80', 'Table de fête', 'anniversaire', '2025', '3'],
  ['https://images.unsplash.com/photo-1559373098-518914f1c315?w=900&q=80', 'Centre de table', 'anniversaire', '2025', '12'],
  ['https://images.unsplash.com/photo-1648297346835-8a7f7dd44528?w=900&q=80', 'Longue table fleurie', 'anniversaire', '2026', '6'],
  ['https://images.unsplash.com/photo-1768776183122-95c7d3adbf3e?w=900&q=80', 'Lettres BABY et ballons', 'baby-shower', '2025', '4'],
  ['https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80', 'Bouquet doux', 'baby-shower', '2026', '3'],
  ['https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=900&q=80', 'Cérémonie en extérieur', 'ceremonie', '2024', '5'],
  ['https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900&q=80', 'Tente de cérémonie', 'ceremonie', '2025', '11'],
  ['https://images.unsplash.com/photo-1712314947761-a8d718bd8c32?w=900&q=80', 'Salle de cérémonie', 'ceremonie', '2026', '3'],
  ['https://images.unsplash.com/photo-1653821355226-6def361cc7ab?w=900&q=80', 'Dîner de réception', 'corporate', '2024', '9'],
  ['https://images.unsplash.com/photo-1772404245181-3701c768fe06?w=900&q=80', 'Table dressée', 'corporate', '2025', '3']
].map((row) => ({ url: row[0], alt: row[1], eventType: row[2], year: row[3], month: row[4] }));

const STOCK = [
  ['https://videos.pexels.com/video-files/31501495/13430945_1920_1080_60fps.mp4', 'Salle fleurie'],
  ['https://videos.pexels.com/video-files/28572592/12423709_1920_1080_25fps.mp4', 'Table de réception'],
  ['https://videos.pexels.com/video-files/29250183/12620940_1920_1080_25fps.mp4', 'Arche florale'],
  ['https://videos.pexels.com/video-files/8015087/8015087-hd_1920_1080_25fps.mp4', 'Ballons de fête']
];

let content = null;
const filters = { type: '', year: '', month: '' };
let shown = [];
let lightIndex = 0;
let lightToken = 0;

function label(item) {
  const name = typeName(item.eventType);
  const month = months()[Number(item.month) - 1] || '';
  return `${name} · ${month} ${item.year}`.trim();
}

function ownedPhotos() {
  return (content.gallery || []).filter((item) => item.mediaType !== 'video' && item.url).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0)).map((item) => ({
    url: item.url,
    alt: tx(item.caption) || 'Décoration événementielle',
    eventType: item.eventType || '',
    year: String(item.year || ''),
    month: String(item.month || '')
  }));
}

function photos() {
  const owned = ownedPhotos();
  return owned.length ? owned : PLACEHOLDERS;
}

function matching() {
  return photos().filter((item) => {
    if (filters.type && item.eventType !== filters.type) return false;
    if (filters.year && String(item.year) !== filters.year) return false;
    if (filters.month && String(item.month) !== filters.month) return false;
    return true;
  });
}

function pill(text, pressed, onClick) {
  const button = el('button', 'gal-pill' + (pressed ? ' is-on' : ''), text);
  button.type = 'button';
  button.setAttribute('aria-pressed', pressed ? 'true' : 'false');
  button.addEventListener('click', onClick);
  return button;
}

function drawFilters() {
  const box = document.querySelector('#filters');
  box.replaceChildren();
  const types = el('div', 'gal-pills');
  [['', text().all], ...SLUGS.map((slug) => [slug, typeName(slug)])].forEach((row) => {
    types.append(pill(row[1], filters.type === row[0], () => { filters.type = row[0]; draw(); }));
  });
  const years = el('div', 'gal-pills');
  const extra = [...new Set(photos().map((item) => String(item.year)).filter(Boolean))].filter((year) => !['2024', '2025', '2026'].includes(year));
  [['', text().all], ['2024', '2024'], ['2025', '2025'], ['2026', '2026'], ...extra.map((year) => [year, year])].forEach((row) => {
    years.append(pill(row[1], filters.year === row[0], () => { filters.year = row[0]; draw(); }));
  });
  const month = document.createElement('select');
  month.className = 'gal-month';
  month.append(new Option(text().all, ''));
  months().forEach((name, index) => month.append(new Option(name, String(index + 1))));
  month.value = filters.month;
  month.addEventListener('change', () => { filters.month = month.value; draw(); });
  box.append(types, years, month);
}

function drawGrid() {
  const gallery = document.querySelector('#gallery');
  shown = matching();
  gallery.classList.add('is-fading');
  gallery.replaceChildren();
  if (!shown.length) {
    gallery.append(el('div', 'empty', text().empty));
  } else {
    shown.forEach((item, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'gal-card';
      const image = document.createElement('img');
      image.src = item.url;
      image.alt = item.alt;
      image.loading = 'lazy';
      const over = el('span', 'gal-over', label(item));
      button.append(image, over);
      button.addEventListener('click', () => openLight(index));
      gallery.append(button);
    });
  }
  window.setTimeout(() => gallery.classList.remove('is-fading'), 30);
}

function drawVideos() {
  const box = document.querySelector('#galVideos');
  box.replaceChildren();
  const owned = (content.gallery || []).filter((item) => item.mediaType === 'video' && item.url).map((item) => [item.url, tx(item.caption) || 'Vidéo']);
  const stock = STOCK.map((row, index) => [row[0], text().films[index] || row[1]]);
  [...owned, ...stock].forEach((row) => {
    const card = el('article', 'gal-video');
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.setAttribute('aria-label', row[1]);
    const source = document.createElement('source');
    source.src = row[0];
    source.type = 'video/mp4';
    video.append(source);
    card.append(video, el('h3', '', row[1]));
    box.append(card);
  });
}

function paintLight() {
  const item = shown[lightIndex];
  if (!item) return;
  const image = document.querySelector('#lightImage');
  image.src = item.url;
  image.alt = item.alt;
  document.querySelector('#lightCaption').textContent = label(item);
}

function openLight(index) {
  lightToken += 1;
  lightIndex = index;
  const box = document.querySelector('#lightbox');
  box.hidden = false;
  requestAnimationFrame(() => box.classList.add('is-open'));
  paintLight();
}

function closeLight() {
  const token = ++lightToken;
  const box = document.querySelector('#lightbox');
  box.classList.remove('is-open');
  window.setTimeout(() => { if (token === lightToken) box.hidden = true; }, 220);
}

function step(delta) {
  if (!shown.length) return;
  lightIndex = (lightIndex + delta + shown.length) % shown.length;
  paintLight();
}

function draw() {
  const box = document.querySelector('#lightbox');
  if (box && !box.hidden) closeLight();
  drawFilters();
  drawGrid();
}

function icon(network) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const shapes = {
    instagram: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm8 2H8a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3zm-4 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm4.6-.9a1 1 0 1 1-1 1 1 1 0 0 1 1-1z',
    tiktok: 'M14 4c.6 2.4 2 3.8 4.2 4.2v2.4c-1.4 0-2.7-.4-4.2-1.2v6.2a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .8.1v2.5a3.1 3.1 0 1 0 2.2 3V4z',
    facebook: 'M14 8h2V5h-2c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.2l.8-3H13V9c0-.6.4-1 1-1z'
  };
  path.setAttribute('d', shapes[network] || shapes.instagram);
  path.setAttribute('fill', 'currentColor');
  svg.append(path);
  return svg;
}

function paintPage() {
  rememberContent(content);
  const pack = text();
  document.querySelector('#galTitle').textContent = pack.title;
  document.querySelector('#galSub').textContent = pack.sub;
  document.querySelector('#galVideosTitle').textContent = pack.videos;
  document.querySelector('#ctaTitle').textContent = pack.ctaTitle;
  document.querySelector('#ctaText').textContent = pack.ctaText;
  document.querySelector('#ctaBtn').textContent = pack.ctaBtn;
  document.querySelector('#lightClose').setAttribute('aria-label', pack.close);
  document.querySelector('#lightPrev').setAttribute('aria-label', pack.prev);
  document.querySelector('#lightNext').setAttribute('aria-label', pack.next);
}

function paintFoot() {
  const home = content.home || {};
  document.querySelector('#footLinksLabel').textContent = text().links;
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
    link.setAttribute('aria-label', item.network || 'Lien');
    link.append(icon(item.network));
    socials.append(link);
  });
}

async function start() {
  await window.ellyI18n;
  content = await loadContent();
  bindLang(() => { paintPage(); paintFoot(); drawVideos(); draw(); });
  document.querySelector('#lightClose').addEventListener('click', closeLight);
  document.querySelector('#lightPrev').addEventListener('click', () => step(-1));
  document.querySelector('#lightNext').addEventListener('click', () => step(1));
  document.querySelector('#lightbox').addEventListener('click', (event) => {
    if (event.target.id === 'lightbox') closeLight();
  });
  document.addEventListener('keydown', (event) => {
    const box = document.querySelector('#lightbox');
    if (box.hidden) return;
    if (event.key === 'Escape') closeLight();
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  });
  paintPage();
  paintFoot();
  drawVideos();
  draw();
}

start();
