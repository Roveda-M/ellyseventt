const HERO = {
  fr: { title: 'Nos Services', sub: 'Des événements sur mesure, créés avec passion', links: 'Liens', contact: 'Contact', offer: 'Ce que nous offrons', book: 'Réserver ce service', film: 'Vidéo' },
  en: { title: 'Our Services', sub: 'Bespoke events, created with passion', links: 'Links', contact: 'Contact', offer: 'What we offer', book: 'Book this service', film: 'Video' }
};

const LOOK = {
  mariage: {
    heading: { fr: 'Mariages de Prestige', en: 'Prestige Weddings' },
    lead: {
      fr: 'Chez Elly\'s Events, nous croyons que chaque mariage mérite d\'être exceptionnel. Notre équipe de décorateurs passionnés crée des univers sur mesure — des arches florales monumentales aux centres de table les plus délicats, des drapés de soie aux installations lumineuses féeriques. Nous travaillons avec les meilleurs artisans et fleuristes de la région lyonnaise pour garantir une qualité irréprochable. Du premier rendez-vous jusqu\'au dernier pétale de rose, nous sommes à vos côtés pour faire de votre mariage un chef-d\'œuvre.',
      en: 'At Elly\'s Events, we believe every wedding deserves to be exceptional. Our team of passionate decorators creates bespoke worlds — from monumental floral arches to the most delicate centrepieces, from silk draping to fairytale lighting. We work with the finest artisans and florists in the Lyon region to guarantee impeccable quality. From the first meeting to the last rose petal, we stay beside you so your wedding becomes a masterpiece.'
    },
    points: {
      fr: ['Conception et design personnalisé de la décoration complète', 'Arches florales, centres de table et compositions sur mesure', 'Drapés, voilages et mise en lumière scénographique', 'Coordination avec les prestataires (traiteur, DJ, photographe)', 'Installation et démontage le jour J', 'Consultation illimitée avant l\'événement'],
      en: ['Personal design of the full decoration', 'Floral arches, centrepieces and bespoke arrangements', 'Draping, veils and scenic lighting', 'Coordination with vendors (caterer, DJ, photographer)', 'Setup and takedown on the day', 'Unlimited consultation before the event']
    },
    main: ['https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1400&q=80', 'Salle de réception de mariage'],
    shots: [
      ['https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=700&q=80', 'Table de mariage'],
      ['https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=700&q=80', 'Bouquet de fleurs'],
      ['https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=700&q=80', 'Composition florale'],
      ['https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=700&q=80', 'Décoration de luxe']
    ],
    videos: [
      'https://videos.pexels.com/video-files/31501495/13430945_1920_1080_60fps.mp4',
      'https://videos.pexels.com/video-files/28572592/12423709_1920_1080_25fps.mp4'
    ],
    music: 'https://archive.org/download/jamendo-184334/01-1645915-Akashic%20Records-Harp%20_amp_%20Strings%20Orchestra%20_Wedding_.mp3',
    musicName: { fr: 'Musique : harpe et cordes', en: 'Music: harp and strings' }
  },
  fiancailles: {
    heading: { fr: 'Fiançailles Inoubliables', en: 'Unforgettable Engagements' },
    lead: {
      fr: 'Le moment où deux âmes s\'unissent mérite un cadre à la hauteur de cette promesse. Elly\'s Events conçoit des décors intimes et élégants qui subliment votre demande en mariage ou votre fête de fiançailles. Des compositions florales romantiques aux ambiances tamisées, chaque détail est pensé pour créer une atmosphère magique et émouvante. Nous transformons vos rêves en réalité avec grâce et sophistication.',
      en: 'The moment two people make a promise deserves a setting worthy of it. Elly\'s Events designs intimate, elegant decor that elevates your proposal or engagement party. From romantic florals to soft lighting, every detail is chosen to create a magical, moving atmosphere. We turn your dreams into reality with grace and sophistication.'
    },
    points: {
      fr: ['Décoration thématique personnalisée', 'Compositions florales romantiques', 'Mise en scène pour la demande en mariage', 'Ambiance lumineuse et musicale', 'Service de photographie décorative'],
      en: ['Personal themed decoration', 'Romantic floral arrangements', 'Staging for the proposal', 'Light and musical atmosphere', 'Decorative photography styling']
    },
    main: ['https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1400&q=80', 'Fleurs et bagues de fiançailles'],
    shots: [
      ['https://images.unsplash.com/photo-1519741497674-611481863552?w=700&q=80', 'Bouquet'],
      ['https://images.unsplash.com/photo-1563292749-0e070ca58b29?w=700&q=80', 'Verres et fleurs'],
      ['https://images.unsplash.com/photo-1559373098-518914f1c315?w=700&q=80', 'Centre de table'],
      ['https://images.unsplash.com/photo-1478146059778-26028b07395a?w=700&q=80', 'Table élégante']
    ],
    videos: [
      'https://videos.pexels.com/video-files/7707326/7707326-hd_1920_1080_25fps.mp4',
      'https://videos.pexels.com/video-files/12350310/12350310-hd_1920_1080_24fps.mp4'
    ],
    music: 'https://archive.org/download/4604wallpaperbykevinmacleod/4604-wallpaper-by-kevin-macleod.mp3',
    musicName: { fr: 'Musique : instrumentale douce', en: 'Music: soft instrumental' }
  },
  anniversaire: {
    heading: { fr: 'Anniversaires d\'Exception', en: 'Exceptional Birthdays' },
    lead: {
      fr: 'Qu\'il s\'agisse d\'un anniversaire intime ou d\'une grande célébration, Elly\'s Events apporte à chaque fête une touche de luxe et d\'originalité. Nos thèmes créatifs, nos installations spectaculaires et notre souci du détail font de chaque anniversaire un événement unique. Des ballons d\'artiste aux gâteaux sur mesure, des photobooth élégants aux tables somptueuses — nous créons des souvenirs qui durent toute une vie.',
      en: 'Whether it is an intimate birthday or a grand celebration, Elly\'s Events brings a touch of luxury and originality to every party. Our creative themes, spectacular installations and care for detail make each birthday unique. From artist balloons to bespoke cakes, from elegant photo booths to sumptuous tables — we create memories that last a lifetime.'
    },
    points: {
      fr: ['Thèmes créatifs et personnalisés', 'Décoration de table et de salle complète', 'Ballons artistiques et installations spéciales', 'Coin photobooth décoré', 'Gâteaux et desserts sur mesure (en partenariat)'],
      en: ['Creative, personal themes', 'Full table and room decoration', 'Artistic balloons and special installations', 'A decorated photo booth corner', 'Bespoke cakes and desserts (with partners)']
    },
    main: ['https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1400&q=80', 'Célébration d’anniversaire'],
    shots: [
      ['https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=700&q=80', 'Salle décorée'],
      ['https://images.unsplash.com/photo-1478146059778-26028b07395a?w=700&q=80', 'Table de fête'],
      ['https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=700&q=80', 'Fleurs'],
      ['https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=700&q=80', 'Détail lumineux']
    ],
    videos: [
      'https://videos.pexels.com/video-files/8015087/8015087-hd_1920_1080_25fps.mp4',
      'https://videos.pexels.com/video-files/7156941/7156941-uhd_3840_2160_25fps.mp4'
    ],
    music: 'https://archive.org/download/3495cheerymondaybykevinmacleod1/3495-cheery-monday-by-kevin-macleod%20(1).mp3',
    musicName: { fr: 'Musique : instrumentale légère', en: 'Music: light instrumental' }
  },
  'baby-shower': {
    heading: { fr: 'Baby Showers Enchantées', en: 'Enchanted Baby Showers' },
    lead: {
      fr: 'Accueillir une nouvelle vie est un moment de pure magie. Elly\'s Events crée des baby showers tendres et raffinées, dans des tonalités douces et des décors féeriques. Des guirlandes délicates aux centres de table adorables, des coins cadeaux élégants aux murs de ballons — chaque élément est choisi avec amour pour célébrer ce moment si précieux.',
      en: 'Welcoming a new life is a moment of pure magic. Elly\'s Events creates tender, refined baby showers in soft tones and fairytale settings. From delicate garlands to charming centrepieces, from elegant gift corners to balloon walls — every element is chosen with care to celebrate this precious moment.'
    },
    points: {
      fr: ['Décoration thématique douce et raffinée', 'Mur de ballons et guirlandes', 'Table de cadeaux et corner souvenirs', 'Sweet table décorée', 'Personnalisation avec le prénom du bébé'],
      en: ['Soft, refined themed decoration', 'Balloon wall and garlands', 'Gift table and memory corner', 'A decorated sweet table', 'Personalisation with the baby\'s name']
    },
    main: ['https://images.unsplash.com/photo-1768776183122-95c7d3adbf3e?w=1400&q=80', 'Lettres lumineuses BABY et ballons'],
    shots: [
      ['https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=700&q=80', 'Ballons de fête'],
      ['https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=700&q=80', 'Fleurs douces'],
      ['https://images.unsplash.com/photo-1478146059778-26028b07395a?w=700&q=80', 'Table dressée'],
      ['https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=700&q=80', 'Détail floral']
    ],
    videos: [
      'https://videos.pexels.com/video-files/7119943/7119943-hd_1080_1920_25fps.mp4',
      'https://videos.pexels.com/video-files/7583171/7583171-hd_1920_1080_25fps.mp4'
    ],
    music: 'https://archive.org/download/matthew-c-wright-1899-november-lullaby-with-babbling-brook/November%20Lullaby%20(with%20Babbling%20Brook).mp3',
    musicName: { fr: 'Musique : berceuse instrumentale', en: 'Music: instrumental lullaby' }
  },
  ceremonie: {
    heading: { fr: 'Cérémonies Majestueuses', en: 'Majestic Ceremonies' },
    lead: {
      fr: 'Les grandes occasions méritent un décor à leur mesure. Qu\'il s\'agisse d\'une cérémonie religieuse, d\'un baptême, d\'une communion ou d\'un événement officiel, Elly\'s Events apporte prestige et élégance à chaque moment solennel. Nos installations respectent la gravité de l\'occasion tout en y ajoutant une beauté incomparable.',
      en: 'Great occasions deserve a setting to match. Whether it is a religious ceremony, a christening, a communion or an official event, Elly\'s Events brings prestige and elegance to every solemn moment. Our installations respect the gravity of the occasion while adding incomparable beauty.'
    },
    points: {
      fr: ['Décoration florale pour lieux de culte et salles', 'Drapés et mise en scène solennelle', 'Installation de jour et éclairage d\'ambiance', 'Coordination avec les officiants', 'Accessoires décoratifs (bougies, rubans, compositions)'],
      en: ['Floral decoration for places of worship and halls', 'Draping and solemn staging', 'Daytime installation and ambient lighting', 'Coordination with officiants', 'Decorative accessories (candles, ribbons, arrangements)']
    },
    main: ['https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=1400&q=80', 'Cérémonie en extérieur'],
    shots: [
      ['https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=700&q=80', 'Tente de cérémonie'],
      ['https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=700&q=80', 'Lieu de réception'],
      ['https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=700&q=80', 'Fleurs de cérémonie'],
      ['https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=700&q=80', 'Table après la cérémonie']
    ],
    videos: [
      'https://videos.pexels.com/video-files/29250183/12620940_1920_1080_25fps.mp4',
      'https://videos.pexels.com/video-files/5032277/5032277-hd_1920_1080_25fps.mp4'
    ],
    music: 'https://archive.org/download/sonatina-in-c-minor-by-kevin-macleod-from-filmmusic-io/sonatina-in-c-minor-by-kevin-macleod-from-filmmusic-io.mp3',
    musicName: { fr: 'Musique : classique instrumentale', en: 'Music: classical instrumental' }
  },
  corporate: {
    heading: { fr: 'Événements Corporate de Prestige', en: 'Prestige Corporate Events' },
    lead: {
      fr: 'Elly\'s Events accompagne les entreprises dans la création d\'événements professionnels mémorables. Lancements de produits, galas, séminaires, soirées de fin d\'année — nous concevons des décors qui reflètent l\'image et les valeurs de votre marque avec sophistication. Notre expertise en scénographie événementielle garantit un impact visuel fort et une expérience unique pour vos invités et collaborateurs.',
      en: 'Elly\'s Events supports companies in creating memorable professional events. Product launches, galas, seminars, end-of-year evenings — we design settings that reflect your brand\'s image and values with sophistication. Our event scenography guarantees a strong visual impact and a unique experience for your guests and teams.'
    },
    points: {
      fr: ['Scénographie et branding événementiel', 'Décoration de salles de conférence et de gala', 'Installations sur mesure aux couleurs de l\'entreprise', 'Signalétique élégante et personnalisée', 'Gestion complète de la décoration de A à Z'],
      en: ['Event scenography and branding', 'Conference and gala room decoration', 'Bespoke installations in the company\'s colours', 'Elegant, personal signage', 'Full decoration management from start to finish']
    },
    main: ['https://images.unsplash.com/photo-1772404245181-3701c768fe06?w=1400&q=80', 'Table dressée pour un événement'],
    shots: [
      ['https://images.unsplash.com/photo-1653821355226-6def361cc7ab?w=700&q=80', 'Dîner de réception'],
      ['https://images.unsplash.com/photo-1563292749-0e070ca58b29?w=700&q=80', 'Verres et centre de table'],
      ['https://images.unsplash.com/photo-1648297346835-8a7f7dd44528?w=700&q=80', 'Longue table fleurie'],
      ['https://images.unsplash.com/photo-1559373098-518914f1c315?w=700&q=80', 'Bougies et fleurs']
    ],
    videos: [
      'https://videos.pexels.com/video-files/8247208/8247208-hd_1920_1080_25fps.mp4',
      'https://videos.pexels.com/video-files/8247213/8247213-hd_1920_1080_25fps.mp4'
    ],
    music: 'https://archive.org/download/feelingoodbykevinmacleod1/feelin-good-by-kevin-macleod%20(1).mp3',
    musicName: { fr: 'Musique : instrumentale moderne', en: 'Music: modern instrumental' }
  }
};

let content = null;
let current = '';
let playMusic = false;

function langPack() {
  const page = content && content.pages && content.pages.services;
  if (!page) return HERO[getLang()] || HERO.fr;
  return {
    title: tx(page.title) || (HERO[getLang()] || HERO.fr).title,
    sub: tx(page.sub) || (HERO[getLang()] || HERO.fr).sub,
    links: tx(page.links) || (HERO[getLang()] || HERO.fr).links,
    contact: tx(page.contact) || (HERO[getLang()] || HERO.fr).contact,
    offer: tx(page.offer) || (HERO[getLang()] || HERO.fr).offer,
    book: tx(page.book) || (HERO[getLang()] || HERO.fr).book,
    film: tx(page.film) || (HERO[getLang()] || HERO.fr).film
  };
}

function viewOf(service) {
  const page = service.page;
  if (!page || !page.lead) return LOOK[service.slug] || null;
  return {
    heading: page.heading,
    lead: page.lead,
    points: page.points || { fr: [], en: [] },
    main: [page.main, page.mainAlt || ''],
    shots: (page.shots || []).map((shot) => [shot.url, shot.alt || '']),
    videos: page.videos || [],
    music: page.music,
    musicName: page.musicName
  };
}

function line(pack, key) {
  const value = pack[key];
  if (!value) return '';
  return value[getLang()] || value.fr || '';
}

function picture(url, alt, eager) {
  const img = document.createElement('img');
  img.src = url;
  img.alt = alt;
  if (!eager) img.loading = 'lazy';
  return img;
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

function paintFoot() {
  rememberContent(content);
  const text = langPack();
  const home = content.home || {};
  document.querySelector('#svcHeroTitle').textContent = text.title;
  document.querySelector('#svcHeroSub').textContent = text.sub;
  document.querySelector('#footTag').textContent = tx(home.tagline) || t('tagline');
  document.querySelector('#footDesc').textContent = tx(home.description) || t('subtitle');
  document.querySelector('#footLinksLabel').textContent = text.links;
  document.querySelector('#footContactLabel').textContent = text.contact;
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
    link.setAttribute('aria-label', tx(item.label) || item.network || 'social');
    link.append(icon(item.network));
    socials.append(link);
  });
}

function paint() {
  const text = langPack();
  const tabs = document.querySelector('#serviceTabs');
  const body = document.querySelector('#serviceBody');
  const services = content.services || [];
  tabs.replaceChildren();
  if (!services.length) {
    body.textContent = t('emptyGallery');
    return;
  }
  if (!services.some((item) => item.slug === current)) current = services[0].slug;
  services.forEach((service) => {
    const button = el('button', '', tx(service.title));
    button.type = 'button';
    button.setAttribute('aria-pressed', service.slug === current ? 'true' : 'false');
    button.addEventListener('click', () => openTab(service.slug));
    tabs.append(button);
  });
  const service = services.find((item) => item.slug === current);
  const look = viewOf(service) || LOOK[service.slug] || LOOK.mariage;
  body.replaceChildren();
  const frame = el('div', 'svc-main');
  frame.append(picture(look.main[0], look.main[1], true));
  const copy = el('div', 'svc-copy');
  copy.append(el('h2', '', line(look, 'heading') || tx(service.title)));
  copy.append(el('p', 'svc-lead', line(look, 'lead')));
  if (look.musicName) copy.append(el('p', 'note', line(look, 'musicName')));
  const startMusic = playMusic;
  playMusic = false;
  if (window.ellySetMusic && look.music) window.ellySetMusic(look.music, line(look, 'musicName'), startMusic);
  copy.append(el('h3', '', text.offer));
  const list = document.createElement('ul');
  list.className = 'svc-points';
  (look.points[getLang()] || look.points.fr).forEach((point) => list.append(el('li', '', point)));
  copy.append(list);
  const book = document.createElement('a');
  book.className = 'btn btn-solid';
  book.href = '/contact';
  book.textContent = text.book;
  copy.append(book);
  const films = el('div', 'svc-films');
  (look.videos || []).forEach((src, index) => {
    const film = el('figure', 'svc-film');
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.setAttribute('aria-label', text.film + ' ' + (index + 1));
    const source = document.createElement('source');
    source.src = src;
    source.type = 'video/mp4';
    video.append(source);
    film.append(video);
    films.append(film);
  });
  const mini = el('div', 'svc-mini');
  look.shots.forEach((shot) => mini.append(picture(shot[0], shot[1])));
  body.append(frame, copy, films, mini);
}

function openTab(slug) {
  if (slug === current) return;
  current = slug;
  const body = document.querySelector('#serviceBody');
  body.classList.add('is-fading');
  window.setTimeout(() => {
    playMusic = true;
    paint();
    requestAnimationFrame(() => body.classList.remove('is-fading'));
  }, 220);
}

async function start() {
  await window.ellyI18n;
  content = await loadContent();
  const hash = location.hash.replace('#', '');
  if ((content.services || []).some((item) => item.slug === hash)) current = hash;
  bindLang(() => { paintFoot(); paint(); });
  paintFoot();
  paint();
  window.addEventListener('hashchange', () => {
    const next = location.hash.replace('#', '');
    if ((content.services || []).some((item) => item.slug === next)) openTab(next);
  });
}

start();
