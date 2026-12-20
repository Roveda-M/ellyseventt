const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function loadEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^([^#=]+)=(.*)$/);
    if (match && !process.env[match[1].trim()]) process.env[match[1].trim()] = match[2].trim();
  }
}

loadEnv();

const express = require('express');
const compression = require('compression');
const session = require('express-session');
const multer = require('multer');
const sharp = require('sharp');
const owner = require('./owner-store');
const { eventTypes } = require('./local-site');

const PORT = process.env.PORT || 4007;
const publicDir = path.join(__dirname, 'public');
const SITE = 'https://ellysevent.fr';
const eventSlugs = new Set(eventTypes.map((item) => item.slug));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 40 * 1024 * 1024 }
});

function asObject(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  return {
    fr: String(value.fr || '').slice(0, 8000),
    en: String(value.en || '').slice(0, 8000)
  };
}

function readObject(value) {
  if (value && typeof value === 'object' && !Array.isArray(value)) return asObject(value);
  try {
    return asObject(JSON.parse(value || '{}'));
  } catch (err) {
    return {};
  }
}

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}

function eventSlug(value) {
  const slug = slugify(value);
  return eventSlugs.has(slug) ? slug : '';
}

async function storeFile(file) {
  const image = /^image\/(jpeg|png|webp|gif)$/.test(file.mimetype);
  const video = /^video\/(mp4|webm)$/.test(file.mimetype);
  if (!image && !video) {
    const error = new Error('Seules les photos JPG, PNG, WEBP et les vidéos MP4 ou WEBM sont acceptées.');
    error.status = 400;
    throw error;
  }
  let buffer = file.buffer;
  let ext = image ? 'webp' : (file.mimetype === 'video/webm' ? 'webm' : 'mp4');
  if (image && file.mimetype !== 'image/gif') {
    buffer = await sharp(file.buffer)
      .rotate()
      .resize({ width: 1800, withoutEnlargement: true })
      .webp({ quality: 76 })
      .toBuffer();
  }
  const objectPath = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}.${ext}`;
  const dir = path.join(process.env.DATA_DIR || path.join(__dirname, 'data'), 'uploads');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, objectPath), buffer);
  return `/media/uploads/${objectPath}`;
}

async function storeAudio(file) {
  const name = String(file.originalname || '').toLowerCase();
  const audio = /^audio\/(mpeg|mp3|ogg|wav|mp4|x-m4a|aac|webm)$/.test(file.mimetype) || /\.(mp3|ogg|wav|m4a)$/.test(name);
  if (!audio) {
    const error = new Error('Seuls les fichiers audio MP3, OGG, WAV ou M4A sont acceptés.');
    error.status = 400;
    throw error;
  }
  const ext = name.endsWith('.ogg') ? 'ogg' : name.endsWith('.wav') ? 'wav' : name.endsWith('.m4a') ? 'm4a' : 'mp3';
  const objectPath = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}.${ext}`;
  const dir = path.join(process.env.DATA_DIR || path.join(__dirname, 'data'), 'uploads');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, objectPath), file.buffer);
  return `/media/uploads/${objectPath}`;
}

function removeStored(url) {
  const local = String(url || '');
  if (!local.startsWith('/media/uploads/')) return;
  const full = path.join(process.env.DATA_DIR || path.join(__dirname, 'data'), 'uploads', path.basename(local));
  if (fs.existsSync(full)) fs.unlinkSync(full);
}

const app = express();
app.use(compression());
app.set('trust proxy', 1);
app.use(express.json({ limit: '1mb' }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'ellys-events-local',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 1000 * 60 * 60 * 12
  }
}));

const loginAttempts = new Map();
const publicAttempts = new Map();

function tooMany(map, key, limit) {
  const now = Date.now();
  const attempt = map.get(key) || { count: 0, reset: now + 10 * 60 * 1000 };
  if (now > attempt.reset) {
    attempt.count = 0;
    attempt.reset = now + 10 * 60 * 1000;
  }
  attempt.count += 1;
  map.set(key, attempt);
  return attempt.count > limit;
}

function requireOwner(req, res, next) {
  if (req.session && req.session.owner) return next();
  res.status(401).json({ error: 'Connexion requise.' });
}

function page(file) {
  return (req, res) => res.sendFile(path.join(publicDir, file));
}

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.get('/api/content', (req, res) => {
  res.json(owner.publicView());
});

app.post('/api/reservations', (req, res) => {
  try {
    if (req.body.website) return res.json({ ok: true });
    if (tooMany(publicAttempts, `book:${req.ip}`, 12)) {
      return res.status(429).json({ error: 'Trop de tentatives. Réessayez dans quelques minutes.' });
    }
    const fullName = String(req.body.fullName || '').trim().slice(0, 140);
    const phone = String(req.body.phone || '').trim().slice(0, 40);
    const email = String(req.body.email || '').trim().slice(0, 160);
    const preferredDate = String(req.body.preferredDate || '');
    const eventType = eventSlug(req.body.eventType);
    const guestCount = String(req.body.guestCount || '').trim().slice(0, 20);
    const budget = String(req.body.budget || '').trim().slice(0, 80);
    const message = String(req.body.message || '').trim().slice(0, 4000);
    if (fullName.length < 2 || phone.length < 6) {
      return res.status(400).json({ error: 'Indiquez le nom et le téléphone.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: "L'email n'est pas valide." });
    }
    if (!eventType) return res.status(400).json({ error: "Choisissez le type d'événement." });
    if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
      return res.status(400).json({ error: 'Choisissez la date.' });
    }
    owner.addAppointment({ fullName, phone, email, eventType, preferredDate, guestCount, budget, message });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "La demande n'a pas été enregistrée." });
  }
});

app.post('/api/reviews', (req, res) => {
  try {
    if (req.body.website) return res.json({ ok: true });
    if (tooMany(publicAttempts, `review:${req.ip}`, 8)) {
      return res.status(429).json({ error: 'Trop de tentatives. Réessayez dans quelques minutes.' });
    }
    const name = String(req.body.name || '').trim().slice(0, 120);
    const rating = Number(req.body.rating);
    const comment = String(req.body.comment || '').trim().slice(0, 4000);
    if (name.length < 2) return res.status(400).json({ error: 'Indiquez votre nom.' });
    if (![1, 2, 3, 4, 5].includes(rating)) return res.status(400).json({ error: 'Choisissez une note de 1 à 5.' });
    if (comment.length < 4) return res.status(400).json({ error: 'Écrivez un commentaire.' });
    owner.addReview({
      name,
      rating,
      body: { fr: comment, en: comment },
      status: 'pending',
      visible: false,
      likes: 0,
      reviewDate: new Date().toISOString().slice(0, 10)
    });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "L'avis n'a pas été enregistré." });
  }
});

app.post('/api/reviews/:id/like', (req, res) => {
  if (tooMany(publicAttempts, `like:${req.ip}`, 40)) {
    return res.status(429).json({ error: 'Trop de tentatives.' });
  }
  const likes = owner.likeReview(req.params.id);
  if (likes == null) return res.status(404).json({ error: 'Avis introuvable.' });
  res.json({ ok: true, likes });
});

app.post('/api/admin/login', (req, res) => {
  if (tooMany(loginAttempts, req.ip, 8)) {
    return res.status(429).json({ error: 'Trop de tentatives. Réessayez dans quelques minutes.' });
  }
  const email = String(req.body.email || '').trim();
  const password = String(req.body.password || '');
  if (!owner.checkLogin(email, password)) {
    return res.status(401).json({ error: 'Email ou mot de passe incorrect.' });
  }
  loginAttempts.delete(req.ip);
  req.session.owner = true;
  req.session.ownerEmail = email.toLowerCase();
  res.json({ ok: true, email: email.toLowerCase() });
});

app.post('/api/admin/logout', (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

app.get('/api/admin/content', requireOwner, (req, res) => {
  res.json(owner.adminView());
});

app.put('/api/admin/home', requireOwner, (req, res) => {
  owner.updateHome({
    heroTitle: asObject(req.body.heroTitle),
    heroSubtitle: asObject(req.body.heroSubtitle),
    tagline: asObject(req.body.tagline),
    subtitle: asObject(req.body.subtitle),
    description: asObject(req.body.description),
    introTitle: asObject(req.body.introTitle),
    introBody: asObject(req.body.introBody),
    aboutTitle: asObject(req.body.aboutTitle),
    aboutBody: asObject(req.body.aboutBody),
    servicesTitle: asObject(req.body.servicesTitle),
    servicesLink: asObject(req.body.servicesLink),
    galleryTitle: asObject(req.body.galleryTitle),
    galleryLink: asObject(req.body.galleryLink),
    reviewsTitle: asObject(req.body.reviewsTitle),
    reviewsLink: asObject(req.body.reviewsLink),
    ctaTitle: asObject(req.body.ctaTitle),
    ctaText: asObject(req.body.ctaText),
    ctaBtn: asObject(req.body.ctaBtn),
    linksLabel: asObject(req.body.linksLabel),
    contactLabel: asObject(req.body.contactLabel),
    quotes: Array.isArray(req.body.quotes) ? req.body.quotes.slice(0, 6).map((quote) => ({
      name: String(quote.name || '').slice(0, 80),
      text: asObject(quote.text)
    })) : undefined,
    heroVideoUrl: String(req.body.heroVideoUrl || '').trim().slice(0, 400)
  });
  res.json({ ok: true });
});

app.post('/api/admin/hero', requireOwner, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Ajoutez une photo ou une vidéo.' });
    const url = await storeFile(req.file);
    if (/^video\//.test(req.file.mimetype)) {
      owner.updateHome({ heroVideoUrl: url });
      return res.json({ url });
    }
    res.json({ item: owner.addHeroImage(url) });
  } catch (err) {
    res.status(err.status || 400).json({ error: err.message || 'Envoi impossible.' });
  }
});

app.delete('/api/admin/hero/:id', requireOwner, (req, res) => {
  const item = owner.deleteHeroImage(req.params.id);
  if (!item) return res.status(404).json({ error: 'Photo introuvable.' });
  removeStored(item.url);
  res.json({ ok: true });
});

app.post('/api/admin/services', requireOwner, (req, res) => {
  const title = asObject(req.body.title);
  if (!title.fr) return res.status(400).json({ error: 'Le titre en français est requis.' });
  const item = owner.addService({
    slug: slugify(req.body.slug || title.fr) || uidSafe(),
    title,
    description: asObject(req.body.description),
    sortOrder: Number(req.body.sortOrder) || 0,
    visible: req.body.visible !== false
  });
  res.json({ item });
});

function uidSafe() {
  return crypto.randomBytes(4).toString('hex');
}

app.put('/api/admin/services/:id', requireOwner, (req, res) => {
  const fields = {};
  if (req.body.title) fields.title = asObject(req.body.title);
  if (req.body.description) fields.description = asObject(req.body.description);
  if (req.body.slug) fields.slug = slugify(req.body.slug);
  if (req.body.sortOrder != null) fields.sortOrder = Number(req.body.sortOrder) || 0;
  if (typeof req.body.visible === 'boolean') fields.visible = req.body.visible;
  const item = owner.updateService(req.params.id, fields);
  if (item && req.body.page) owner.updateServicePage(req.params.id, req.body.page);
  if (!item) return res.status(404).json({ error: 'Service introuvable.' });
  res.json({ ok: true });
});

app.delete('/api/admin/services/:id', requireOwner, (req, res) => {
  if (!owner.deleteService(req.params.id)) return res.status(404).json({ error: 'Service introuvable.' });
  res.json({ ok: true });
});

app.post('/api/admin/gallery', requireOwner, upload.single('file'), async (req, res) => {
  try {
    const eventType = eventSlug(req.body.eventType);
    const year = Number(req.body.year);
    const month = Number(req.body.month);
    if (!eventType) return res.status(400).json({ error: "Choisissez le type d'événement." });
    if (year < 2000 || year > 2100) return res.status(400).json({ error: "Choisissez l'année." });
    if (month < 1 || month > 12) return res.status(400).json({ error: 'Choisissez le mois.' });
    if (!req.file) return res.status(400).json({ error: 'Ajoutez une photo ou une vidéo.' });
    const url = await storeFile(req.file);
    const item = owner.addGallery({
      eventType,
      year,
      month,
      mediaType: /^video\//.test(req.file.mimetype) ? 'video' : 'image',
      url,
      caption: readObject(req.body.caption),
      sortOrder: Number(req.body.sortOrder) || 0,
      visible: true
    });
    res.json({ item });
  } catch (err) {
    res.status(err.status || 400).json({ error: err.message || 'Envoi impossible.' });
  }
});

app.put('/api/admin/gallery/:id', requireOwner, (req, res) => {
  const fields = {};
  if (req.body.caption) fields.caption = asObject(req.body.caption);
  if (req.body.eventType) fields.eventType = eventSlug(req.body.eventType) || undefined;
  if (req.body.year != null) fields.year = Number(req.body.year);
  if (req.body.month != null) fields.month = Number(req.body.month);
  if (typeof req.body.visible === 'boolean') fields.visible = req.body.visible;
  if (req.body.sortOrder != null) fields.sortOrder = Number(req.body.sortOrder) || 0;
  const item = owner.updateGallery(req.params.id, fields);
  if (!item) return res.status(404).json({ error: 'Média introuvable.' });
  res.json({ ok: true });
});

app.delete('/api/admin/gallery/:id', requireOwner, (req, res) => {
  const item = owner.deleteGallery(req.params.id);
  if (!item) return res.status(404).json({ error: 'Média introuvable.' });
  removeStored(item.url);
  res.json({ ok: true });
});

app.post('/api/admin/music', requireOwner, upload.single('file'), async (req, res) => {
  try {
    const current = owner.adminView().music || {};
    let url = current.url || owner.DEFAULT_MUSIC_URL;
    if (req.file) url = await storeAudio(req.file);
    const previous = owner.setMusic({
      url,
      title: String(req.body.title || current.title || 'Gymnopédie n° 1').slice(0, 120),
      enabled: req.body.enabled == null ? current.enabled : req.body.enabled !== 'false' && req.body.enabled !== false,
      volume: req.body.volume == null ? current.volume : Number(req.body.volume)
    });
    if (previous && previous !== url) removeStored(previous);
    res.json({ ok: true, url });
  } catch (err) {
    res.status(err.status || 400).json({ error: err.message || 'Envoi impossible.' });
  }
});

app.delete('/api/admin/music', requireOwner, (req, res) => {
  const previous = owner.setMusic({ url: owner.DEFAULT_MUSIC_URL, title: 'Gymnopédie n° 1' });
  if (previous && previous !== owner.DEFAULT_MUSIC_URL) removeStored(previous);
  res.json({ ok: true });
});

app.post('/api/admin/videos', requireOwner, upload.single('file'), async (req, res) => {
  try {
    let url = String(req.body.url || '').trim().slice(0, 800);
    let mediaType = 'embed';
    if (req.file) {
      url = await storeFile(req.file);
      mediaType = 'video';
    } else if (!url) {
      return res.status(400).json({ error: 'Ajoutez une vidéo ou un lien.' });
    }
    const item = owner.addVideo({
      title: readObject(req.body.title),
      url,
      mediaType,
      eventType: eventSlug(req.body.eventType),
      visible: true
    });
    res.json({ item });
  } catch (err) {
    res.status(err.status || 400).json({ error: err.message || 'Envoi impossible.' });
  }
});

app.put('/api/admin/videos/:id', requireOwner, (req, res) => {
  const fields = {};
  if (req.body.title) fields.title = asObject(req.body.title);
  if (req.body.url != null) fields.url = String(req.body.url || '').trim().slice(0, 800);
  if (req.body.eventType != null) fields.eventType = eventSlug(req.body.eventType);
  if (typeof req.body.visible === 'boolean') fields.visible = req.body.visible;
  const item = owner.updateVideo(req.params.id, fields);
  if (!item) return res.status(404).json({ error: 'Vidéo introuvable.' });
  res.json({ ok: true });
});

app.delete('/api/admin/videos/:id', requireOwner, (req, res) => {
  const item = owner.deleteVideo(req.params.id);
  if (!item) return res.status(404).json({ error: 'Vidéo introuvable.' });
  removeStored(item.url);
  res.json({ ok: true });
});

app.post('/api/admin/reviews', requireOwner, (req, res) => {
  const name = String(req.body.name || '').trim().slice(0, 120);
  const rating = Number(req.body.rating);
  const body = asObject(req.body.body);
  if (name.length < 2 || !body.fr) return res.status(400).json({ error: 'Nom et texte français requis.' });
  if (![1, 2, 3, 4, 5].includes(rating)) return res.status(400).json({ error: 'Note de 1 à 5.' });
  const status = ['pending', 'approved', 'rejected'].includes(req.body.status) ? req.body.status : 'approved';
  const item = owner.addReview({
    name,
    rating,
    body,
    status,
    visible: status === 'approved' && req.body.visible !== false,
    likes: Number(req.body.likes) || 0,
    reviewDate: /^\d{4}-\d{2}-\d{2}$/.test(req.body.reviewDate || '') ? req.body.reviewDate : new Date().toISOString().slice(0, 10)
  });
  res.json({ item });
});

app.put('/api/admin/reviews/:id', requireOwner, (req, res) => {
  const fields = {};
  if (req.body.name != null) fields.name = String(req.body.name || '').trim().slice(0, 120);
  if (req.body.rating != null) fields.rating = Number(req.body.rating);
  if (req.body.body) fields.body = asObject(req.body.body);
  if (req.body.status) fields.status = req.body.status;
  if (typeof req.body.visible === 'boolean') fields.visible = req.body.visible;
  const item = owner.updateReview(req.params.id, fields);
  if (!item) return res.status(404).json({ error: 'Avis introuvable.' });
  res.json({ ok: true });
});

app.delete('/api/admin/reviews/:id', requireOwner, (req, res) => {
  if (!owner.deleteReview(req.params.id)) return res.status(404).json({ error: 'Avis introuvable.' });
  res.json({ ok: true });
});

app.patch('/api/admin/reservations/:id', requireOwner, (req, res) => {
  const status = ['new', 'confirmed', 'cancelled'].includes(req.body.status) ? req.body.status : '';
  if (!status || !owner.patchAppointment(req.params.id, status)) {
    return res.status(404).json({ error: 'Réservation introuvable.' });
  }
  res.json({ ok: true });
});

app.delete('/api/admin/reservations/:id', requireOwner, (req, res) => {
  if (!owner.deleteAppointment(req.params.id)) return res.status(404).json({ error: 'Réservation introuvable.' });
  res.json({ ok: true });
});

app.put('/api/admin/contact', requireOwner, (req, res) => {
  owner.updateContact({
    phone: String(req.body.phone || '').trim().slice(0, 40),
    email: String(req.body.email || '').trim().slice(0, 160),
    address: asObject(req.body.address),
    website: String(req.body.website || '').trim().slice(0, 300),
    mapQuery: String(req.body.mapQuery || '').trim().slice(0, 300),
    lede: asObject(req.body.lede),
    instagram: String(req.body.instagram || '').trim().slice(0, 300),
    tiktok: String(req.body.tiktok || '').trim().slice(0, 300),
    facebook: String(req.body.facebook || '').trim().slice(0, 300)
  });
  res.json({ ok: true });
});

app.post('/api/admin/social', requireOwner, (req, res) => {
  const item = owner.addSocial({
    network: String(req.body.network || 'instagram').trim().slice(0, 40),
    url: String(req.body.url || '').trim().slice(0, 300),
    label: asObject(req.body.label)
  });
  res.json({ item });
});

app.put('/api/admin/social/:id', requireOwner, (req, res) => {
  const item = owner.updateSocial(req.params.id, {
    network: String(req.body.network || '').trim().slice(0, 40),
    url: String(req.body.url || '').trim().slice(0, 300),
    label: asObject(req.body.label)
  });
  if (!item) return res.status(404).json({ error: 'Lien introuvable.' });
  res.json({ ok: true });
});

app.delete('/api/admin/social/:id', requireOwner, (req, res) => {
  if (!owner.deleteSocial(req.params.id)) return res.status(404).json({ error: 'Lien introuvable.' });
  res.json({ ok: true });
});

app.post('/api/admin/password', requireOwner, (req, res) => {
  const password = String(req.body.password || '');
  if (password.length < 8) return res.status(400).json({ error: 'Le mot de passe doit contenir au moins 8 caractères.' });
  owner.setPassword(password);
  res.json({ ok: true });
});

app.put('/api/admin/pages', requireOwner, (req, res) => {
  res.json(owner.updatePages(req.body || {}));
});

app.put('/api/admin/settings', requireOwner, (req, res) => {
  const fields = {};
  if (req.body.siteName != null) fields.siteName = String(req.body.siteName || '').slice(0, 80);
  if (req.body.logoUrl != null) fields.logoUrl = String(req.body.logoUrl || '').slice(0, 400);
  if (typeof req.body.likesEnabled === 'boolean') fields.likesEnabled = req.body.likesEnabled;
  if (req.body.copyright) fields.copyright = asObject(req.body.copyright);
  res.json(owner.updateSettings(fields));
});

app.post('/api/admin/logo', requireOwner, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Ajoutez une image.' });
    const url = await storeFile(req.file);
    owner.updateSettings({ logoUrl: url });
    res.json({ url });
  } catch (err) {
    res.status(err.status || 400).json({ error: err.message || 'Envoi impossible.' });
  }
});

app.post('/api/admin/services/:id/media', requireOwner, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Ajoutez un fichier.' });
    const slot = ['main', 'shot', 'video'].includes(req.body.slot) ? req.body.slot : 'shot';
    const url = slot === 'video' && /^video\//.test(req.file.mimetype) ? await storeFile(req.file) : await storeFile(req.file);
    const item = owner.addServiceMedia(req.params.id, slot, url);
    if (!item) return res.status(404).json({ error: 'Service introuvable.' });
    res.json({ url });
  } catch (err) {
    res.status(err.status || 400).json({ error: err.message || 'Envoi impossible.' });
  }
});

app.delete('/api/admin/services/:id/media', requireOwner, (req, res) => {
  const item = owner.removeServiceMedia(req.params.id, String(req.body.url || ''));
  if (!item) return res.status(404).json({ error: 'Service introuvable.' });
  removeStored(req.body.url);
  res.json({ ok: true });
});

app.put('/api/admin/invitations', requireOwner, (req, res) => {
  res.json(owner.updateInvitations(req.body || {}));
});

app.get('/', page('index.html'));
app.get('/services', page('services.html'));
app.get('/galerie', page('gallery.html'));
app.get('/invitations', page('invitations.html'));
app.get('/avis', page('reviews.html'));
app.get('/contact', page('contact.html'));
app.get('/admin', page('admin.html'));
app.use('/media/uploads', express.static(path.join(process.env.DATA_DIR || path.join(__dirname, 'data'), 'uploads')));
app.use(express.static(publicDir));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Elly's Events listening on ${PORT}`);
});
