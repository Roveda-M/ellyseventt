const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { localSiteContent } = require('./local-site');
const siteCopy = require('./site-copy');
const translations = require('./public/translations.json');

const dataDir = process.env.DATA_DIR || path.join(__dirname, 'data');
const filePath = path.join(dataDir, 'site.json');

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function uid() {
  return crypto.randomUUID();
}

function seed() {
  return {
    email: String(process.env.ADMIN_EMAIL || 'info@ellysevent.fr').trim().toLowerCase(),
    passwordHash: '',
    passwordSalt: '',
    appointments: [],
    content: localSiteContent()
  };
}

let state;

function save() {
  fs.mkdirSync(dataDir, { recursive: true });
  const tmp = `${filePath}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(state));
  fs.renameSync(tmp, filePath);
}

function hashPassword(password, salt) {
  return crypto.scryptSync(String(password), salt, 32).toString('hex');
}

function setPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  state.passwordSalt = salt;
  state.passwordHash = hashPassword(password, salt);
  if (process.env.ADMIN_EMAIL) state.email = String(process.env.ADMIN_EMAIL).trim().toLowerCase();
  save();
}

const DEFAULT_MUSIC_URL = 'https://archive.org/download/erik-satie-gymnopedie-no.-1-piano/Merula/Audio/BGM/Erik%20Satie%20-%20Gymnopedie%20No.1%20-%20Piano.mp3';

function load() {
  fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(filePath)) state = seed();
  else state = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  if (!state.content) state = seed();
  if (!Array.isArray(state.appointments)) state.appointments = [];
  if (!state.content.home) state.content.home = localSiteContent().home;
  if (!Array.isArray(state.content.home.heroImages)) state.content.home.heroImages = [];
  if (!Array.isArray(state.content.services)) state.content.services = [];
  if (!Array.isArray(state.content.gallery)) state.content.gallery = [];
  if (!Array.isArray(state.content.videos)) state.content.videos = [];
  if (!Array.isArray(state.content.reviews)) state.content.reviews = [];
  if (!Array.isArray(state.content.social)) state.content.social = [];
  if (!state.content.contact) state.content.contact = localSiteContent().contact;
  if (!state.content.music || !state.content.music.url) {
    state.content.music = { url: DEFAULT_MUSIC_URL, title: 'Gymnopédie n° 1' };
  }
  if (!state.content.invitations || typeof state.content.invitations !== 'object' || Array.isArray(state.content.invitations)) {
    state.content.invitations = { items: {}, custom: [] };
  }
  if (!state.content.invitations.items || typeof state.content.invitations.items !== 'object') state.content.invitations.items = {};
  if (!Array.isArray(state.content.invitations.custom)) state.content.invitations.custom = [];
  ensureContent();
  if (!state.passwordHash && String(process.env.ADMIN_PASSWORD || '').length >= 8) setPassword(process.env.ADMIN_PASSWORD);
  else save();
}

function blankText(value) {
  const text = typeof value === 'string' ? value.trim() : '';
  return !text || text === 'Texte à venir.' || text === 'Text to come.' || text === 'Chaque détail, une émotion' || text === 'Every detail, one emotion';
}

function fillLang(target, key, value) {
  if (!value) return;
  if (!target[key] || typeof target[key] !== 'object' || Array.isArray(target[key])) target[key] = { fr: '', en: '' };
  if (blankText(target[key].fr)) target[key].fr = value.fr || '';
  if (blankText(target[key].en)) target[key].en = value.en || '';
}

function ensureContent() {
  const content = state.content;
  Object.keys(siteCopy.homePatch).forEach((key) => {
    const value = siteCopy.homePatch[key];
    if (key === 'quotes') {
      if (!Array.isArray(content.home.quotes) || !content.home.quotes.length) content.home.quotes = clone(value);
      return;
    }
    fillLang(content.home, key, value);
  });
  if (content.home.heroTitle && content.home.heroTitle.fr === "Elly's Events") {
    content.home.heroTitle = { fr: "ELLY'S EVENTS", en: "ELLY'S EVENTS" };
  }
  (content.services || []).forEach((service) => {
    if (siteCopy.lines[service.slug]) fillLang(service, 'description', siteCopy.lines[service.slug]);
    const seed = siteCopy.servicePages[service.slug];
    if (!seed) {
      if (!service.page) service.page = { heading: clone(service.title), lead: clone(service.description), points: { fr: [], en: [] }, main: '', mainAlt: '', shots: [], videos: [], music: '', musicName: { fr: '', en: '' } };
      return;
    }
    if (!service.page) service.page = clone(seed);
    if (!service.page.heading) service.page.heading = clone(seed.heading);
    if (!service.page.lead || blankText(service.page.lead.fr)) service.page.lead = clone(seed.lead);
    if (!service.page.points || !(service.page.points.fr || []).length) service.page.points = clone(seed.points);
    if (!service.page.main) service.page.main = seed.main;
    if (!service.page.mainAlt) service.page.mainAlt = seed.mainAlt;
    if (!Array.isArray(service.page.shots) || !service.page.shots.length) service.page.shots = clone(seed.shots);
    if (!Array.isArray(service.page.videos) || !service.page.videos.length) service.page.videos = seed.videos.slice();
    if (!service.page.music) service.page.music = seed.music;
    if (!service.page.musicName) service.page.musicName = clone(seed.musicName);
  });
  if (!content.pages || typeof content.pages !== 'object') content.pages = {};
  ['services', 'gallery', 'invitations'].forEach((key) => {
    if (!content.pages[key]) content.pages[key] = clone(siteCopy.pages[key]);
    else {
      Object.keys(siteCopy.pages[key]).forEach((field) => {
        const seed = siteCopy.pages[key][field];
        if (seed && typeof seed === 'object' && Object.prototype.hasOwnProperty.call(seed, 'fr')) fillLang(content.pages[key], field, seed);
        else if (content.pages[key][field] == null) content.pages[key][field] = clone(seed);
      });
    }
  });
  if (!content.contact.lede || blankText(content.contact.lede.fr)) content.contact.lede = clone(siteCopy.contactLede);
  if (!content.settings || typeof content.settings !== 'object') content.settings = clone(siteCopy.settingsSeed);
  else {
    if (!content.settings.siteName) content.settings.siteName = siteCopy.settingsSeed.siteName;
    if (content.settings.siteName === "Elly's Events") content.settings.siteName = "ELLY'S EVENTS";
  if (content.settings.logoUrl == null) content.settings.logoUrl = '';
    if (content.settings.likesEnabled == null) content.settings.likesEnabled = true;
    if (!content.settings.copyright) content.settings.copyright = clone(siteCopy.settingsSeed.copyright);
    const chrome = chromeUi();
    if (!content.settings.ui) content.settings.ui = chrome;
    else Object.keys(chrome).forEach((key) => { if (!content.settings.ui[key]) content.settings.ui[key] = chrome[key]; });
  }
  if (content.music) {
    if (content.music.enabled == null) content.music.enabled = true;
    if (content.music.volume == null) content.music.volume = 0.3;
  }
  (content.gallery || []).forEach((item, index) => {
    if (item.sortOrder == null) item.sortOrder = index;
  });
}

function checkLogin(email, password) {
  if (!state.passwordHash || !state.passwordSalt) return false;
  if (String(email || '').trim().toLowerCase() !== state.email) return false;
  const got = Buffer.from(hashPassword(password, state.passwordSalt), 'hex');
  const have = Buffer.from(state.passwordHash, 'hex');
  if (got.length !== have.length) return false;
  return crypto.timingSafeEqual(got, have);
}

function publicView() {
  const view = clone(state.content);
  view.services = (view.services || []).filter((item) => item.visible !== false);
  view.gallery = (view.gallery || []).filter((item) => item.visible !== false);
  view.videos = (view.videos || []).filter((item) => item.visible !== false);
  view.reviews = (view.reviews || []).filter((item) => item.visible !== false && (item.status || 'approved') === 'approved');
  return view;
}

function adminView() {
  const view = clone(state.content);
  view.appointments = clone(state.appointments);
  view.email = state.email;
  return view;
}

function updateHome(fields) {
  Object.keys(fields || {}).forEach((key) => {
    if (fields[key] !== undefined) state.content.home[key] = fields[key];
  });
  save();
}

function addHeroImage(url) {
  const item = { id: uid(), url, sortOrder: state.content.home.heroImages.length };
  state.content.home.heroImages.push(item);
  save();
  return item;
}

function deleteHeroImage(id) {
  const item = state.content.home.heroImages.find((row) => row.id === id);
  state.content.home.heroImages = state.content.home.heroImages.filter((row) => row.id !== id);
  save();
  return item || null;
}

function updateContact(contact) {
  state.content.contact = { ...state.content.contact, ...contact };
  save();
}

function chromeUi() {
  const ui = {};
  const skip = new Set(['introTitle', 'tagline', 'subtitle', 'rights', 'servicesTitle', 'galleryTitle', 'reviewsTitle', 'contactTitle']);
  Object.keys(translations.fr || {}).forEach((key) => {
    if (skip.has(key) || typeof translations.fr[key] !== 'string') return;
    ui[key] = { fr: translations.fr[key], en: (translations.en && translations.en[key]) || translations.fr[key] };
  });
  return ui;
}

function addService(service) {
  service.id = uid();
  if (!service.page) {
    service.page = {
      heading: clone(service.title || {}),
      lead: clone(service.description || {}),
      points: { fr: [], en: [] },
      main: '',
      mainAlt: { fr: '', en: '' },
      shots: [],
      videos: [],
      music: '',
      musicName: { fr: '', en: '' }
    };
  }
  state.content.services.push(service);
  save();
  return service;
}

function updateService(id, fields) {
  const service = state.content.services.find((item) => item.id === id);
  if (!service) return null;
  Object.assign(service, fields, { id });
  save();
  return service;
}

function deleteService(id) {
  const before = state.content.services.length;
  state.content.services = state.content.services.filter((item) => item.id !== id);
  if (state.content.services.length === before) return false;
  save();
  return true;
}

function addGallery(item) {
  item.id = uid();
  state.content.gallery.push(item);
  save();
  return item;
}

function updateGallery(id, fields) {
  const item = state.content.gallery.find((row) => row.id === id);
  if (!item) return null;
  Object.assign(item, fields, { id });
  save();
  return item;
}

function deleteGallery(id) {
  const item = state.content.gallery.find((row) => row.id === id);
  state.content.gallery = state.content.gallery.filter((row) => row.id !== id);
  if (!item) return null;
  save();
  return item;
}

function addVideo(item) {
  item.id = uid();
  state.content.videos.push(item);
  save();
  return item;
}

function updateVideo(id, fields) {
  const item = state.content.videos.find((row) => row.id === id);
  if (!item) return null;
  Object.assign(item, fields, { id });
  save();
  return item;
}

function deleteVideo(id) {
  const item = state.content.videos.find((row) => row.id === id);
  state.content.videos = state.content.videos.filter((row) => row.id !== id);
  if (!item) return null;
  save();
  return item;
}

function addSocial(link) {
  link.id = uid();
  state.content.social.push(link);
  save();
  return link;
}

function updateSocial(id, fields) {
  const item = state.content.social.find((row) => row.id === id);
  if (!item) return null;
  Object.assign(item, fields, { id });
  save();
  return item;
}

function deleteSocial(id) {
  const before = state.content.social.length;
  state.content.social = state.content.social.filter((item) => item.id !== id);
  if (state.content.social.length === before) return false;
  save();
  return true;
}

function addReview(review) {
  review.id = uid();
  review.likes = Number(review.likes) || 0;
  state.content.reviews.unshift(review);
  save();
  return review;
}

function updateReview(id, fields) {
  const review = state.content.reviews.find((item) => item.id === id);
  if (!review) return null;
  const likes = review.likes || 0;
  Object.assign(review, fields, { id, likes: fields.likes != null ? fields.likes : likes });
  save();
  return review;
}

function deleteReview(id) {
  const before = state.content.reviews.length;
  state.content.reviews = state.content.reviews.filter((item) => item.id !== id);
  if (state.content.reviews.length === before) return false;
  save();
  return true;
}

function likeReview(id) {
  const review = state.content.reviews.find((item) => item.id === id);
  if (!review) return null;
  if (state.content.settings && state.content.settings.likesEnabled === false) return null;
  if (review.visible === false || (review.status || 'approved') !== 'approved') return null;
  review.likes = (Number(review.likes) || 0) + 1;
  save();
  return review.likes;
}

function setMusic(music) {
  const current = state.content.music || {};
  const previous = current.url;
  const volume = Number(music.volume != null ? music.volume : current.volume);
  state.content.music = {
    url: String(music.url || current.url || DEFAULT_MUSIC_URL).slice(0, 800),
    title: String(music.title || current.title || 'Gymnopédie n° 1').slice(0, 120),
    enabled: music.enabled != null ? music.enabled !== false : current.enabled !== false,
    volume: Number.isFinite(volume) ? Math.max(0, Math.min(1, volume)) : 0.3
  };
  save();
  return previous;
}

function updatePages(pages) {
  state.content.pages = { ...(state.content.pages || {}), ...(pages || {}) };
  save();
  return state.content.pages;
}

function updateSettings(fields) {
  state.content.settings = { ...(state.content.settings || {}), ...(fields || {}) };
  save();
  return state.content.settings;
}

function cleanList(value, limit) {
  return Array.isArray(value) ? value.map((item) => String(item || '').slice(0, 300)).filter(Boolean).slice(0, limit) : [];
}

function updateServicePage(id, page) {
  const service = state.content.services.find((item) => item.id === id);
  if (!service || !page) return null;
  const current = service.page || {};
  service.page = {
    heading: page.heading || current.heading || { fr: '', en: '' },
    lead: page.lead || current.lead || { fr: '', en: '' },
    points: {
      fr: cleanList(page.points && page.points.fr, 20),
      en: cleanList(page.points && page.points.en, 20)
    },
    main: String(page.main != null ? page.main : current.main || '').slice(0, 800),
    mainAlt: String(page.mainAlt != null ? page.mainAlt : current.mainAlt || '').slice(0, 160),
    shots: Array.isArray(page.shots) ? page.shots.slice(0, 8).map((shot) => ({ url: String(shot.url || '').slice(0, 800), alt: String(shot.alt || '').slice(0, 160) })).filter((shot) => shot.url) : (current.shots || []),
    videos: cleanList(page.videos, 4).map((item) => item.slice(0, 800)),
    music: String(page.music != null ? page.music : current.music || '').slice(0, 800),
    musicName: page.musicName || current.musicName || { fr: '', en: '' }
  };
  save();
  return service;
}

function addServiceMedia(id, slot, url) {
  const service = state.content.services.find((item) => item.id === id);
  if (!service) return null;
  if (!service.page) service.page = { shots: [], videos: [] };
  if (slot === 'main') service.page.main = url;
  else if (slot === 'video') {
    service.page.videos = [...(service.page.videos || []), url].slice(0, 4);
  } else {
    service.page.shots = [...(service.page.shots || []), { url, alt: '' }].slice(0, 8);
  }
  save();
  return service;
}

function removeServiceMedia(id, url) {
  const service = state.content.services.find((item) => item.id === id);
  if (!service || !service.page) return null;
  if (service.page.main === url) service.page.main = '';
  service.page.shots = (service.page.shots || []).filter((shot) => shot.url !== url);
  service.page.videos = (service.page.videos || []).filter((item) => item !== url);
  save();
  return service;
}

function updateInvitations(body) {
  const incoming = body && body.items && typeof body.items === 'object' ? body.items : {};
  const items = {};
  Object.keys(incoming).slice(0, 80).forEach((id) => {
    if (!/^[a-z0-9-]{1,40}$/.test(id)) return;
    const row = incoming[id] || {};
    const order = Number(row.order);
    const sample = row.sample && typeof row.sample === 'object' ? row.sample : {};
    const message = sample.message && typeof sample.message === 'object' ? sample.message : {};
    items[id] = {
      visible: row.visible !== false,
      order: Number.isFinite(order) ? Math.max(0, Math.min(999, order)) : 0,
      accent: /^#[0-9a-fA-F]{6}$/.test(row.accent || '') ? row.accent : '#D4A574',
      sample: {
        names: String(sample.names || '').slice(0, 160),
        date: String(sample.date || '').slice(0, 20),
        time: String(sample.time || '').slice(0, 10),
        place: String(sample.place || '').slice(0, 160),
        message: { fr: String(message.fr || '').slice(0, 400), en: String(message.en || '').slice(0, 400) },
        rsvp: String(sample.rsvp || '').slice(0, 80)
      }
    };
  });
  state.content.invitations = {
    items,
    custom: Array.isArray(state.content.invitations.custom) ? state.content.invitations.custom : []
  };
  save();
  return state.content.invitations;
}

function addAppointment(row) {
  row.id = uid();
  row.status = 'new';
  row.createdAt = new Date().toISOString();
  state.appointments.unshift(row);
  state.appointments = state.appointments.slice(0, 200);
  save();
  return row;
}

function patchAppointment(id, status) {
  const row = state.appointments.find((item) => item.id === id);
  if (!row) return false;
  row.status = status;
  save();
  return true;
}

function deleteAppointment(id) {
  const before = state.appointments.length;
  state.appointments = state.appointments.filter((item) => item.id !== id);
  if (state.appointments.length === before) return false;
  save();
  return true;
}

load();

module.exports = {
  checkLogin,
  setPassword,
  publicView,
  adminView,
  updateHome,
  addHeroImage,
  deleteHeroImage,
  updateContact,
  addService,
  updateService,
  deleteService,
  addGallery,
  updateGallery,
  deleteGallery,
  addVideo,
  updateVideo,
  deleteVideo,
  addSocial,
  updateSocial,
  deleteSocial,
  addReview,
  updateReview,
  deleteReview,
  likeReview,
  setMusic,
  updatePages,
  updateSettings,
  updateServicePage,
  addServiceMedia,
  removeServiceMedia,
  updateInvitations,
  DEFAULT_MUSIC_URL,
  addAppointment,
  patchAppointment,
  deleteAppointment
};
