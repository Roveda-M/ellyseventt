let UI = { fr: {}, en: {} };

window.ellyI18n = fetch('/translations.json')
  .then((response) => response.json())
  .then((data) => {
    UI = data;
    applyI18n();
    return data;
  })
  .catch(() => UI);

function getLang() {
  return localStorage.getItem('elly-lang') === 'en' ? 'en' : 'fr';
}

function setLang(lang) {
  localStorage.setItem('elly-lang', lang === 'en' ? 'en' : 'fr');
  document.documentElement.lang = getLang();
}

function t(key) {
  const pack = UI[getLang()] || UI.fr || {};
  return pack[key] || (UI.fr && UI.fr[key]) || key;
}

function tx(value) {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[getLang()] || value.fr || value.en || '';
}

function monthName(month) {
  const list = t('months');
  return Array.isArray(list) ? (list[Number(month) - 1] || '') : '';
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

let siteContent = null;

function rememberContent(data) {
  siteContent = data || null;
  applySite();
}

function applySite() {
  if (!siteContent) return;
  const settings = siteContent.settings || {};
  const home = siteContent.home || {};
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const pack = settings.ui && settings.ui[node.dataset.i18n];
    if (pack) node.textContent = tx(pack);
  });
  const name = settings.siteName || home.name || '';
  document.querySelectorAll('.brand').forEach((node) => {
    const small = node.querySelector('small');
    node.replaceChildren();
    if (settings.logoUrl) {
      const image = document.createElement('img');
      image.src = settings.logoUrl;
      image.alt = name;
      image.style.height = '36px';
      node.append(image);
    }
    if (name) node.append(document.createTextNode(name));
    if (small) node.append(small);
  });
  if (name) document.querySelectorAll('.foot-logo').forEach((node) => { node.textContent = name; });
  if (settings.copyright) document.querySelectorAll('.foot-bar, .footer-row > span').forEach((node) => { node.textContent = tx(settings.copyright); });
  const music = document.querySelector('#musicToggle');
  if (music && siteContent.music && siteContent.music.enabled === false) music.hidden = true;
  if (music && siteContent.music && siteContent.music.enabled !== false) music.hidden = false;
}

function applyI18n() {
  document.documentElement.lang = getLang();
  document.querySelectorAll('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n); });
  applySite();
  document.querySelectorAll('.langs button').forEach((button) => {
    button.setAttribute('aria-pressed', button.dataset.lang === getLang() ? 'true' : 'false');
  });
  const music = document.querySelector('#musicToggle');
  if (music) {
    const label = music.getAttribute('aria-label') || '';
    if (label === 'Musique' || label === 'Music') music.setAttribute('aria-label', getLang() === 'en' ? 'Music' : 'Musique');
  }
  const path = location.pathname;
  document.querySelectorAll('.nav a').forEach((link) => {
    const href = link.getAttribute('href');
    link.setAttribute('aria-current', href === path || (path === '/' && href === '/') ? 'page' : 'false');
  });
}

function bindLang(redraw) {
  document.querySelectorAll('.langs button').forEach((button) => {
    button.addEventListener('click', () => {
      setLang(button.dataset.lang);
      applyI18n();
      if (redraw) redraw();
    });
  });
  const menu = document.querySelector('.menu-btn');
  if (menu) menu.addEventListener('click', () => document.querySelector('.nav')?.classList.toggle('open'));
}

async function loadContent() {
  const response = await fetch('/api/content');
  if (!response.ok) throw new Error('content');
  return response.json();
}

function stars(count) {
  return '★★★★★'.slice(0, count) + '☆☆☆☆☆'.slice(0, 5 - count);
}

const PIANO_MUSIC = 'https://archive.org/download/erik-satie-gymnopedie-no.-1-piano/Merula/Audio/BGM/Erik%20Satie%20-%20Gymnopedie%20No.1%20-%20Piano.mp3';
const FALLBACK_MUSIC = 'https://archive.org/download/ice-flow-by-kevin-macleod_20191009/ice-flow-by-kevin-macleod.mp3';

function mountMusic() {
  if (!document.body || document.body.classList.contains('admin-body')) return;
  if (document.querySelector('#musicToggle')) return;
  const button = el('button', 'music-toggle', '♫');
  button.id = 'musicToggle';
  button.type = 'button';
  button.setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-label', 'Musique');
  const audio = document.createElement('audio');
  audio.loop = true;
  audio.preload = 'none';
  audio.volume = 0.3;
  document.body.append(button, audio);
  let url = FALLBACK_MUSIC;
  let chosen = false;
  let armed = false;
  window.ellySetMusic = (next, label, play) => {
    if (!next) return;
    chosen = true;
    url = next;
    if (label) button.setAttribute('aria-label', label);
    if (audio.dataset.track !== next) {
      audio.dataset.track = next;
      audio.src = next;
    }
    if (!play) return;
    armed = true;
    button.textContent = '❚❚';
    button.classList.add('is-on');
    button.setAttribute('aria-pressed', 'true');
    audio.play().catch(() => {
      button.textContent = '♫';
      button.classList.remove('is-on');
      button.setAttribute('aria-pressed', 'false');
    });
  };
  loadContent().then((data) => {
    rememberContent(data);
    const level = Number(data.music && data.music.volume);
    if (Number.isFinite(level)) audio.volume = Math.max(0, Math.min(1, level));
    if (data.music && data.music.enabled === false) {
      button.hidden = true;
      audio.pause();
      return;
    }
    if (chosen) return;
    const saved = data.music && data.music.url;
    if (saved && saved !== PIANO_MUSIC) url = saved;
  }).catch(() => {});
  button.addEventListener('click', async () => {
    if (!armed && document.body.classList.contains('services')) return;
    if (audio.dataset.track !== url) {
      audio.dataset.track = url;
      audio.src = url;
    }
    if (audio.paused) {
      button.textContent = '❚❚';
      button.classList.add('is-on');
      button.setAttribute('aria-pressed', 'true');
      try {
        await audio.play();
      } catch (err) {
        button.textContent = '♫';
        button.classList.remove('is-on');
        button.setAttribute('aria-pressed', 'false');
      }
    } else {
      audio.pause();
      button.textContent = '♫';
      button.classList.remove('is-on');
      button.setAttribute('aria-pressed', 'false');
    }
  });
}

mountMusic();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js');
  });
}
