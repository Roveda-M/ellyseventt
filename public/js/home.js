let content = null;

const COPY = {
  fr: {
    heroTitle: "ELLY'S EVENTS",
    tagline: "Ton Style, Notre Magie",
    introTitle: "L'Art de la Décoration Événementielle",
    intro: "Depuis notre création, Elly's Events s'est imposé comme une référence incontournable dans l'univers de la décoration événementielle de luxe à Lyon et dans toute la France. Notre maison allie savoir-faire artisanal, créativité sans limite et une attention méticuleuse aux moindres détails pour transformer chaque événement en une expérience inoubliable. Chaque création est unique, pensée et réalisée sur mesure pour refléter l'essence même de vos rêves.",
    aboutTitle: "Notre Maison",
    about: "Fondée avec la passion de créer des moments d'exception, Elly's Events est née de la conviction que chaque événement mérite une touche de magie. Basée à Lyon, au cœur de la France, notre maison de décoration événementielle réunit une équipe de créateurs talentueux, de fleuristes d'art et de scénographes passionnés. Notre philosophie est simple : votre style, notre magie. Nous écoutons vos envies, comprenons votre vision et la transformons en une réalité qui dépasse vos attentes. Chaque projet est une œuvre unique, réalisée avec des matériaux nobles, un sens aigu de l'esthétique et un engagement total envers l'excellence.",
    servicesTitle: "Nos services",
    discover: "Découvrir nos services",
    galleryTitle: "Nos Réalisations",
    galleryBtn: "Voir la galerie complète",
    reviewsTitle: "Ce que disent nos clients",
    reviewsBtn: "Voir tous les avis",
    ctaTitle: "Prêt à créer votre événement de rêve ?",
    ctaText: "Contactez-nous pour une consultation personnalisée",
    ctaBtn: "Réserver maintenant",
    links: "Liens rapides",
    contact: "Contact",
    lines: {
      mariage: "Des mises en scène féeriques pour le plus beau jour de votre vie",
      fiancailles: "Célébrez votre engagement avec une élégance raffinée",
      anniversaire: "Des célébrations mémorables, à la hauteur de chaque année",
      "baby-shower": "Des moments de douceur et de joie pour accueillir la vie",
      ceremonie: "Des décors majestueux pour vos moments les plus solennels",
      corporate: "Des événements d'entreprise qui marquent les esprits"
    },
    quotes: [
      { name: "Camille", text: "Chaque détail était juste, du premier tissu à la dernière bougie." },
      { name: "Inès", text: "La salle était lumineuse, calme, et entièrement à notre image." },
      { name: "Léa", text: "Une organisation précise, et une décoration que nos invités regardaient encore." }
    ]
  },
  en: {
    heroTitle: "ELLY'S EVENTS",
    tagline: "Your Style, Our Magic",
    introTitle: "The Art of Event Decoration",
    intro: "Since we began, Elly's Events has become a reference for luxury event decoration in Lyon and across France. Our house brings together craftsmanship, boundless creativity and meticulous care for every detail, so each event becomes an unforgettable experience. Every creation is unique, designed and made to measure to reflect the very essence of your dreams.",
    aboutTitle: "Our House",
    about: "Founded with a passion for exceptional moments, Elly's Events was born from the belief that every event deserves a touch of magic. Based in Lyon, in the heart of France, our event decoration house brings together talented designers, artist florists and passionate set designers. Our philosophy is simple: your style, our magic. We listen to your wishes, understand your vision and turn it into a reality that goes beyond your expectations. Each project is a unique work, made with noble materials, a sharp sense of beauty and a total commitment to excellence.",
    servicesTitle: "Our services",
    discover: "Discover our services",
    galleryTitle: "Our work",
    galleryBtn: "View the full gallery",
    reviewsTitle: "What our clients say",
    reviewsBtn: "View all reviews",
    ctaTitle: "Ready to create your dream event?",
    ctaText: "Contact us for a personal consultation",
    ctaBtn: "Reserve now",
    links: "Quick links",
    contact: "Contact",
    lines: {
      mariage: "Fairytale settings for the most beautiful day of your life",
      fiancailles: "Celebrate your engagement with refined elegance",
      anniversaire: "Memorable celebrations, worthy of every year",
      "baby-shower": "Gentle, joyful moments to welcome a new life",
      ceremonie: "Majestic settings for your most solemn moments",
      corporate: "Company events that stay in the mind"
    },
    quotes: [
      { name: "Camille", text: "Every detail was right, from the first fabric to the last candle." },
      { name: "Inès", text: "The room was luminous, calm, and entirely ours." },
      { name: "Léa", text: "Precise planning, and a setting our guests kept looking at." }
    ]
  }
};

function copy() {
  return COPY[getLang()] || COPY.fr;
}

const HERO_PHOTO = 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80';
const SERVICE_PHOTOS = {
  mariage: ['https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80', 'Décoration de table de mariage'],
  fiancailles: ['https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=600&q=80', 'Fleurs et bague de fiançailles'],
  anniversaire: ['https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80', 'Célébration d’anniversaire'],
  'baby-shower': ['https://images.unsplash.com/photo-1768776183122-95c7d3adbf3e?w=600&q=80', 'Lettres lumineuses BABY avec des ballons pastel'],
  ceremonie: ['https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80', 'Décoration de cérémonie'],
  corporate: ['https://images.unsplash.com/photo-1772404245181-3701c768fe06?w=600&q=80', 'Table dressée avec fleurs et bougies pour un événement']
};
const GALLERY_PHOTOS = [
  ['https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=500&q=80', 'Fleurs de mariage'],
  ['https://images.unsplash.com/photo-1478146059778-26028b07395a?w=500&q=80', 'Table élégante'],
  ['https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=500&q=80', 'Lieu de réception'],
  ['https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=500&q=80', 'Composition florale'],
  ['https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=500&q=80', 'Cérémonie en extérieur'],
  ['https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=500&q=80', 'Décoration de luxe']
];

function photo(src, alt) {
  const image = document.createElement('img');
  image.src = src;
  image.alt = alt;
  image.loading = 'lazy';
  return image;
}

function socialIcon(network) {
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

function paintHero(home) {
  const hero = document.querySelector('#hero');
  const image = (home.heroImages || [])[0];
  const video = home.heroVideoUrl || '';
  const veil = 'linear-gradient(rgba(255,248,240,0.3), rgba(255,248,240,0.5))';
  const src = image && image.url ? image.url : HERO_PHOTO;
  hero.style.backgroundImage = `${veil}, url("${src}")`;
  hero.classList.toggle('has-media', /\.(mp4|webm)(\?|$)/i.test(video) && !(image && image.url));
}

function draw() {
  if (!content) return;
  const text = copy();
  const home = content.home || {};
  rememberContent(content);
  document.querySelector('#heroTitle').textContent = tx(home.heroTitle) || text.heroTitle;
  document.querySelector('#heroSub').textContent = tx(home.heroSubtitle) || tx(home.tagline);
  document.querySelector('#introTitle').textContent = tx(home.introTitle) || text.introTitle;
  document.querySelector('#introBody').textContent = tx(home.introBody) || text.intro;
  document.querySelector('#aboutTitle').textContent = tx(home.aboutTitle) || text.aboutTitle;
  document.querySelector('#aboutBody').textContent = tx(home.aboutBody) || text.about;
  document.querySelector('#servicesTitle').textContent = tx(home.servicesTitle) || text.servicesTitle;
  document.querySelector('#servicesLink').textContent = tx(home.servicesLink) || text.discover;
  document.querySelector('#galleryTitle').textContent = tx(home.galleryTitle) || text.galleryTitle;
  document.querySelector('#galleryLink').textContent = tx(home.galleryLink) || text.galleryBtn;
  document.querySelector('#reviewsTitle').textContent = tx(home.reviewsTitle) || text.reviewsTitle;
  document.querySelector('#reviewsLink').textContent = tx(home.reviewsLink) || text.reviewsBtn;
  document.querySelector('#ctaTitle').textContent = tx(home.ctaTitle) || text.ctaTitle;
  document.querySelector('#ctaText').textContent = tx(home.ctaText) || text.ctaText;
  document.querySelector('#ctaLink').textContent = tx(home.ctaBtn) || text.ctaBtn;
  document.querySelector('#footTag').textContent = tx(home.tagline) || text.tagline;
  document.querySelector('#footDesc').textContent = tx(home.description) || text.intro;
  document.querySelector('#footLinksLabel').textContent = tx(home.linksLabel) || text.links;
  document.querySelector('#footContactLabel').textContent = tx(home.contactLabel) || text.contact;
  const contact = content.contact || {};
  document.querySelector('#footPhone').textContent = contact.phone || '';
  document.querySelector('#footEmail').textContent = contact.email || '';
  document.querySelector('#footAddress').textContent = tx(contact.address);
  paintHero(home);

  const featured = document.querySelector('#featured');
  featured.replaceChildren();
  (content.services || []).slice(0, 6).forEach((service) => {
    const card = el('a', 'svc');
    card.href = `/services#${service.slug}`;
    const shot = (service.page && service.page.main) ? [service.page.main, service.page.mainAlt || ''] : (SERVICE_PHOTOS[service.slug] || SERVICE_PHOTOS.mariage);
    card.append(photo(shot[0], shot[1]));
    card.append(el('h3', '', tx(service.title)));
    card.append(el('p', '', tx(service.description) || text.lines[service.slug] || ''));
    featured.append(card);
  });

  const gallery = document.querySelector('#galleryPreview');
  gallery.replaceChildren();
  const shots = content.gallery || [];
  for (let index = 0; index < 6; index += 1) {
    const item = shots[index];
    const frame = el('div', 'shot');
    const fallback = GALLERY_PHOTOS[index];
    if (item && item.mediaType === 'video') {
      const video = document.createElement('video');
      video.src = item.url;
      video.muted = true;
      frame.append(video);
    } else if (item) {
      frame.append(photo(item.url, tx(item.caption) || fallback[1]));
    } else {
      frame.append(photo(fallback[0], fallback[1]));
    }
    gallery.append(frame);
  }

  const quotes = document.querySelector('#quotes');
  quotes.replaceChildren();
  const live = (content.reviews || []).slice(0, 3).map((review) => ({
    name: review.name,
    text: tx(review.body),
    rating: review.rating || 5
  }));
  const storedQuotes = (home.quotes || []).map((quote) => ({ name: quote.name, text: tx(quote.text), rating: 5 }));
  (live.length ? live : (storedQuotes.length ? storedQuotes : text.quotes)).slice(0, 3).forEach((quote) => {
    const card = el('article', 'quote');
    card.append(el('span', 'mark', '“'));
    card.append(el('p', 'stars', stars(quote.rating || 5)));
    card.append(el('p', '', quote.text));
    card.append(el('p', 'who', quote.name));
    quotes.append(card);
  });

  const socials = document.querySelector('#socials');
  socials.replaceChildren();
  (content.social || []).forEach((item) => {
    const node = item.url ? document.createElement('a') : document.createElement('span');
    node.className = 'soc';
    node.append(socialIcon(item.network));
    node.setAttribute('aria-label', tx(item.label) || item.network);
    if (item.url) {
      node.href = item.url;
      node.target = '_blank';
      node.rel = 'noopener';
    }
    socials.append(node);
  });
  paintHero(home);
  watch();
}

function watch() {
  const nodes = [...document.querySelectorAll('.reveal')];
  if (!nodes.length || !('IntersectionObserver' in window)) {
    nodes.forEach((node) => node.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.16 });
  nodes.forEach((node) => io.observe(node));
}

function onScroll() {
  document.querySelector('#topbar').classList.toggle('is-solid', window.scrollY > 24);
}

async function start() {
  document.documentElement.classList.add('home-scroll');
  await window.ellyI18n;
  content = await loadContent();
  bindLang(draw);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  draw();
}

start();
