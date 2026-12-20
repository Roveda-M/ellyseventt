let data = null;
let panel = 'home';

const panelEl = () => document.querySelector('#panel');

async function api(url, options = {}) {
  const opts = { method: options.method || 'GET', credentials: 'same-origin' };
  if (options.body instanceof FormData) opts.body = options.body;
  else if (options.body) {
    opts.headers = { 'Content-Type': 'application/json' };
    opts.body = JSON.stringify(options.body);
  }
  const response = await fetch(url, opts);
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.error || 'Erreur');
  return payload;
}

async function refresh() {
  data = await api('/api/admin/content');
  draw();
}

function button(label, action) {
  const node = document.createElement('button');
  node.type = 'button';
  node.className = 'btn';
  node.textContent = label;
  node.addEventListener('click', action);
  return node;
}

function langs(value, onType) {
  const grid = document.createElement('div');
  grid.className = 'lang-grid';
  ['fr', 'en'].forEach((lang) => {
    const field = document.createElement('textarea');
    field.placeholder = lang.toUpperCase();
    field.value = value?.[lang] || '';
    field.addEventListener('input', () => onType(lang, field.value));
    grid.append(field);
  });
  return grid;
}

function line(label, node) {
  const wrap = el('label', 'stack');
  wrap.append(el('span', '', label), node);
  return wrap;
}

function drawHome() {
  const root = panelEl();
  const home = data.home;
  root.replaceChildren(el('h2', '', 'Accueil'));
  const fields = [
    ['Titre', 'heroTitle'],
    ['Sous-titre hero', 'heroSubtitle'],
    ['Signature', 'tagline'],
    ['Sous-titre', 'subtitle'],
    ['Description', 'description'],
    ['Titre intro', 'introTitle'],
    ['Texte intro', 'introBody'],
    ['Titre Notre Maison', 'aboutTitle'],
    ['Texte Notre Maison', 'aboutBody'],
    ['Titre services', 'servicesTitle'],
    ['Bouton services', 'servicesLink'],
    ['Titre réalisations', 'galleryTitle'],
    ['Bouton galerie', 'galleryLink'],
    ['Titre avis', 'reviewsTitle'],
    ['Bouton avis', 'reviewsLink'],
    ['Titre appel', 'ctaTitle'],
    ['Texte appel', 'ctaText'],
    ['Bouton appel', 'ctaBtn'],
    ['Titre liens', 'linksLabel'],
    ['Titre contact pied', 'contactLabel']
  ];
  fields.forEach(([label, key]) => {
    root.append(el('p', 'muted', label));
    root.append(langs(home[key], (lang, value) => { home[key] = { ...(home[key] || {}), [lang]: value }; }));
  });
  const video = document.createElement('input');
  video.value = home.heroVideoUrl || '';
  video.addEventListener('input', () => { home.heroVideoUrl = video.value; });
  (home.quotes || []).forEach((quote, index) => {
    const name = document.createElement('input');
    name.value = quote.name || '';
    name.addEventListener('input', () => { home.quotes[index].name = name.value; });
    root.append(line(`Avis ${index + 1}`, name));
    root.append(langs(quote.text, (lang, value) => { home.quotes[index].text = { ...(home.quotes[index].text || {}), [lang]: value }; }));
  });
  root.append(line('Vidéo hero (lien ou fichier envoyé)', video));
  root.append(button('Enregistrer', async () => {
    await api('/api/admin/home', { method: 'PUT', body: home });
    await refresh();
  }));
  const file = document.createElement('input');
  file.type = 'file';
  file.accept = 'image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm';
  root.append(file, button('Envoyer le fichier hero', async () => {
    if (!file.files[0]) return;
    const body = new FormData();
    body.append('file', file.files[0]);
    await api('/api/admin/hero', { method: 'POST', body });
    await refresh();
  }));
  (home.heroImages || []).forEach((item) => {
    const row = el('div', 'row');
    const image = document.createElement('img');
    image.src = item.url;
    image.style.width = '120px';
    row.append(image, button('Supprimer', async () => {
      await api(`/api/admin/hero/${item.id}`, { method: 'DELETE' });
      await refresh();
    }));
    root.append(row);
  });
}

function drawServices() {
  const root = panelEl();
  root.replaceChildren(el('h2', '', 'Services'));
  data.services.forEach((service) => {
    const card = el('article', 'card');
    card.append(el('p', 'muted', service.slug));
    card.append(langs(service.title, (lang, value) => { service.title = { ...(service.title || {}), [lang]: value }; }));
    card.append(langs(service.description, (lang, value) => { service.description = { ...(service.description || {}), [lang]: value }; }));
    const page = service.page || (service.page = { heading: {}, lead: {}, points: { fr: [], en: [] }, shots: [], videos: [], music: '', musicName: {} });
    card.append(el('p', 'muted', 'Titre de la page'));
    card.append(langs(page.heading, (lang, value) => { page.heading = { ...(page.heading || {}), [lang]: value }; }));
    card.append(el('p', 'muted', 'Texte'));
    card.append(langs(page.lead, (lang, value) => { page.lead = { ...(page.lead || {}), [lang]: value }; }));
    const pointsFr = document.createElement('textarea');
    pointsFr.value = (page.points && page.points.fr || []).join('\n');
    const pointsEn = document.createElement('textarea');
    pointsEn.value = (page.points && page.points.en || []).join('\n');
    card.append(line('Liste FR', pointsFr), line('Liste EN', pointsEn));
    const music = document.createElement('input');
    music.value = page.music || '';
    card.append(line('Musique', music));
    card.append(langs(page.musicName, (lang, value) => { page.musicName = { ...(page.musicName || {}), [lang]: value }; }));
    const row = el('div', 'row');
    row.append(
      button('Enregistrer', async () => {
        page.points = {
          fr: pointsFr.value.split('\n').map((line) => line.trim()).filter(Boolean),
          en: pointsEn.value.split('\n').map((line) => line.trim()).filter(Boolean)
        };
        page.music = music.value;
        await api(`/api/admin/services/${service.id}`, { method: 'PUT', body: { ...service, page } });
        await refresh();
      }),
      button(service.visible === false ? 'Afficher' : 'Masquer', async () => {
        await api(`/api/admin/services/${service.id}`, { method: 'PUT', body: { visible: service.visible === false } });
        await refresh();
      }),
      button('Supprimer', async () => { await api(`/api/admin/services/${service.id}`, { method: 'DELETE' }); await refresh(); })
    );
    card.append(row);
    const mainFile = document.createElement('input');
    mainFile.type = 'file';
    mainFile.accept = 'image/jpeg,image/png,image/webp';
    card.append(el('p', 'muted', page.main || 'Photo principale'), mainFile, button('Photo principale', async () => {
      if (!mainFile.files[0]) return;
      const body = new FormData();
      body.append('file', mainFile.files[0]);
      body.append('slot', 'main');
      await api(`/api/admin/services/${service.id}/media`, { method: 'POST', body });
      await refresh();
    }));
    async function savePage() {
      await api(`/api/admin/services/${service.id}`, { method: 'PUT', body: { ...service, page } });
      await refresh();
    }
    (page.shots || []).forEach((shot, index) => {
      const shotRow = el('div', 'row');
      shotRow.append(el('span', '', shot.url), button('Monter', async () => {
        if (index === 0) return;
        const previous = page.shots[index - 1];
        page.shots[index - 1] = shot;
        page.shots[index] = previous;
        await savePage();
      }), button('Descendre', async () => {
        if (index >= page.shots.length - 1) return;
        const next = page.shots[index + 1];
        page.shots[index + 1] = shot;
        page.shots[index] = next;
        await savePage();
      }), button('Supprimer', async () => {
        await api(`/api/admin/services/${service.id}/media`, { method: 'DELETE', body: { url: shot.url } });
        await refresh();
      }));
      card.append(shotRow);
    });
    const shotFile = document.createElement('input');
    shotFile.type = 'file';
    shotFile.accept = 'image/jpeg,image/png,image/webp';
    card.append(shotFile, button('Ajouter une photo', async () => {
      if (!shotFile.files[0]) return;
      const body = new FormData();
      body.append('file', shotFile.files[0]);
      body.append('slot', 'shot');
      await api(`/api/admin/services/${service.id}/media`, { method: 'POST', body });
      await refresh();
    }));
    (page.videos || []).forEach((url, index) => {
      const videoRow = el('div', 'row');
      videoRow.append(el('span', '', url), button('Monter', async () => {
        if (index === 0) return;
        page.videos[index] = page.videos[index - 1];
        page.videos[index - 1] = url;
        await savePage();
      }), button('Descendre', async () => {
        if (index >= page.videos.length - 1) return;
        page.videos[index] = page.videos[index + 1];
        page.videos[index + 1] = url;
        await savePage();
      }), button('Supprimer', async () => {
        await api(`/api/admin/services/${service.id}/media`, { method: 'DELETE', body: { url } });
        await refresh();
      }));
      card.append(videoRow);
    });
    const videoFile = document.createElement('input');
    videoFile.type = 'file';
    videoFile.accept = 'video/mp4,video/webm';
    card.append(videoFile, button('Ajouter une vidéo', async () => {
      if (!videoFile.files[0]) return;
      const body = new FormData();
      body.append('file', videoFile.files[0]);
      body.append('slot', 'video');
      await api(`/api/admin/services/${service.id}/media`, { method: 'POST', body });
      await refresh();
    }));
    root.append(card);
  });
  if (data.pages && data.pages.services) {
    const hero = data.pages.services;
    root.append(el('h3', '', 'Haut de page'));
    ['title', 'sub', 'offer', 'book', 'film'].forEach((key) => {
      root.append(el('p', 'muted', key));
      root.append(langs(hero[key], (lang, value) => { hero[key] = { ...(hero[key] || {}), [lang]: value }; }));
    });
    root.append(button('Enregistrer le haut de page', async () => {
      await api('/api/admin/pages', { method: 'PUT', body: { services: data.pages.services } });
      await refresh();
    }));
  }
  root.append(button('Ajouter un service', async () => {
    await api('/api/admin/services', { method: 'POST', body: { title: { fr: 'Nouveau service', en: 'New service' }, description: { fr: 'Texte à venir.', en: 'Text to come.' }, sortOrder: data.services.length + 1 } });
    await refresh();
  }));
}

function eventSelect(selected) {
  const select = document.createElement('select');
  data.services.forEach((service) => select.append(new Option(service.title?.fr || service.slug, service.slug)));
  if (selected) select.value = selected;
  return select;
}

function drawGallery() {
  const root = panelEl();
  root.replaceChildren(el('h2', '', 'Galerie'));
  const page = data.pages && data.pages.gallery;
  if (page) {
    ['title', 'sub', 'empty', 'videos', 'ctaTitle', 'ctaText', 'ctaBtn'].forEach((key) => {
      root.append(el('p', 'muted', key));
      root.append(langs(page[key], (lang, value) => { page[key] = { ...(page[key] || {}), [lang]: value }; }));
    });
    root.append(button('Enregistrer les textes', async () => {
      await api('/api/admin/pages', { method: 'PUT', body: { gallery: data.pages.gallery } });
      await refresh();
    }));
  }
  const type = eventSelect('mariage');
  const year = document.createElement('input');
  year.type = 'number';
  year.value = '2026';
  const month = document.createElement('select');
  for (let index = 1; index <= 12; index += 1) month.append(new Option(String(index), String(index)));
  const caption = document.createElement('input');
  caption.placeholder = 'Légende';
  const file = document.createElement('input');
  file.type = 'file';
  file.accept = 'image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm';
  root.append(line('Type', type), line('Année', year), line('Mois', month), line('Légende', caption), file);
  root.append(button('Envoyer', async () => {
    if (!file.files[0]) return;
    const body = new FormData();
    body.append('file', file.files[0]);
    body.append('eventType', type.value);
    body.append('year', year.value);
    body.append('month', month.value);
    body.append('caption', JSON.stringify({ fr: caption.value, en: caption.value }));
    await api('/api/admin/gallery', { method: 'POST', body });
    await refresh();
  }));
  const galleryItems = [...(data.gallery || [])].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
  galleryItems.forEach((item, index) => {
    const row = el('div', 'card');
    row.append(el('p', '', `${item.eventType} · ${item.month}/${item.year} · ${item.mediaType}`));
    row.append(button('Monter', async () => {
      if (!galleryItems[index - 1]) return;
      await api(`/api/admin/gallery/${item.id}`, { method: 'PUT', body: { sortOrder: galleryItems[index - 1].sortOrder || index - 1 } });
      await api(`/api/admin/gallery/${galleryItems[index - 1].id}`, { method: 'PUT', body: { sortOrder: item.sortOrder || index } });
      await refresh();
    }), button('Descendre', async () => {
      if (!galleryItems[index + 1]) return;
      await api(`/api/admin/gallery/${item.id}`, { method: 'PUT', body: { sortOrder: galleryItems[index + 1].sortOrder || index + 1 } });
      await api(`/api/admin/gallery/${galleryItems[index + 1].id}`, { method: 'PUT', body: { sortOrder: item.sortOrder || index } });
      await refresh();
    }), button(item.visible === false ? 'Afficher' : 'Masquer', async () => {
      await api(`/api/admin/gallery/${item.id}`, { method: 'PUT', body: { visible: item.visible === false } });
      await refresh();
    }), button('Supprimer', async () => {
      await api(`/api/admin/gallery/${item.id}`, { method: 'DELETE' });
      await refresh();
    }));
    root.append(row);
  });
}

function drawReviews() {
  const root = panelEl();
  root.replaceChildren(el('h2', '', 'Avis'));
  (data.reviews || []).forEach((review) => {
    const card = el('article', 'card');
    const nameInput = document.createElement('input');
    nameInput.value = review.name || '';
    const bodyInput = document.createElement('textarea');
    bodyInput.value = review.body?.fr || '';
    card.append(el('strong', '', `${review.rating}/5 · ${review.status} · ♡ ${review.likes || 0}`));
    card.append(line('Nom', nameInput), line('Texte', bodyInput));
    const row = el('div', 'row');
    row.append(button('Enregistrer', async () => {
      await api(`/api/admin/reviews/${review.id}`, { method: 'PUT', body: { name: nameInput.value, body: { fr: bodyInput.value, en: bodyInput.value } } });
      await refresh();
    }));
    row.append(button('Approuver', async () => {
      await api(`/api/admin/reviews/${review.id}`, { method: 'PUT', body: { status: 'approved', visible: true } });
      await refresh();
    }), button('Refuser', async () => {
      await api(`/api/admin/reviews/${review.id}`, { method: 'PUT', body: { status: 'rejected', visible: false } });
      await refresh();
    }), button('Supprimer', async () => {
      await api(`/api/admin/reviews/${review.id}`, { method: 'DELETE' });
      await refresh();
    }));
    card.append(row);
    root.append(card);
  });
  const name = document.createElement('input');
  name.placeholder = 'Nom';
  const rating = document.createElement('input');
  rating.type = 'number';
  rating.min = '1';
  rating.max = '5';
  rating.value = '5';
  const text = document.createElement('textarea');
  text.placeholder = 'Texte';
  root.append(name, rating, text, button('Ajouter un avis publié', async () => {
    await api('/api/admin/reviews', { method: 'POST', body: { name: name.value, rating: Number(rating.value), body: { fr: text.value, en: text.value }, status: 'approved', visible: true } });
    await refresh();
  }));
}

function drawBookings() {
  const root = panelEl();
  root.replaceChildren(el('h2', '', 'Réservations'));
  if (!(data.appointments || []).length) root.append(el('p', 'note', 'Aucune demande.'));
  (data.appointments || []).forEach((item) => {
    const card = el('article', 'card');
    card.append(el('p', '', `${item.fullName} · ${item.eventType} · ${item.preferredDate} · ${item.status}`));
    card.append(el('p', 'muted', `${item.phone} · ${item.email} · ${item.guestCount || ''} · ${item.budget || ''}`));
    card.append(el('p', '', item.message || ''));
    const row = el('div', 'row');
    row.append(button('Confirmer', async () => {
      await api(`/api/admin/reservations/${item.id}`, { method: 'PATCH', body: { status: 'confirmed' } });
      await refresh();
    }), button('Annuler', async () => {
      await api(`/api/admin/reservations/${item.id}`, { method: 'PATCH', body: { status: 'cancelled' } });
      await refresh();
    }), button('Supprimer', async () => {
      await api(`/api/admin/reservations/${item.id}`, { method: 'DELETE' });
      await refresh();
    }));
    card.append(row);
    root.append(card);
  });
}

function drawContact() {
  const root = panelEl();
  const contact = data.contact;
  root.replaceChildren(el('h2', '', 'Contact'));
  const phone = document.createElement('input');
  phone.value = contact.phone || '';
  const email = document.createElement('input');
  email.value = contact.email || '';
  const website = document.createElement('input');
  website.value = contact.website || '';
  const mapQuery = document.createElement('input');
  mapQuery.value = contact.mapQuery || '';
  const instagram = document.createElement('input');
  instagram.value = contact.instagram || '';
  const tiktok = document.createElement('input');
  tiktok.value = contact.tiktok || '';
  const facebook = document.createElement('input');
  facebook.value = contact.facebook || '';
  root.append(el('p', 'muted', 'Introduction'));
  root.append(langs(contact.lede, (lang, value) => { contact.lede = { ...(contact.lede || {}), [lang]: value }; }));
  root.append(
    line('Téléphone', phone),
    line('Email', email),
    line('Site', website),
    line('Carte', mapQuery),
    line('Instagram', instagram),
    line('TikTok', tiktok),
    line('Facebook', facebook),
    el('p', 'muted', 'Adresse')
  );
  root.append(langs(contact.address, (lang, value) => { contact.address = { ...(contact.address || {}), [lang]: value }; }));
  root.append(button('Enregistrer', async () => {
    await api('/api/admin/contact', {
      method: 'PUT',
      body: {
        phone: phone.value,
        email: email.value,
        website: website.value,
        mapQuery: mapQuery.value,
        instagram: instagram.value,
        tiktok: tiktok.value,
        facebook: facebook.value,
        address: contact.address,
        lede: contact.lede
      }
    });
    await refresh();
  }));
}

function drawVideos() {
  const root = panelEl();
  root.replaceChildren();
  const music = data.music || {};
  const box = el('article', 'card');
  box.append(el('h2', '', 'Musique'));
  const title = document.createElement('input');
  title.value = music.title || '';
  const file = document.createElement('input');
  file.type = 'file';
  file.accept = 'audio/mpeg,audio/ogg,audio/wav,.mp3,.ogg,.wav,.m4a';
  const note = el('p', 'error', '');
  const enabled = document.createElement('input');
  enabled.type = 'checkbox';
  enabled.checked = music.enabled !== false;
  const volume = document.createElement('input');
  volume.type = 'number';
  volume.min = '0';
  volume.max = '1';
  volume.step = '0.1';
  volume.value = music.volume == null ? '0.3' : String(music.volume);
  box.append(line('Titre', title), line('Volume 0 à 1', volume), line('Bouton visible', enabled), file, el('p', 'muted', music.url || ''), note);
  const row = el('div', 'row');
  row.append(button('Enregistrer la musique', async () => {
    try {
      const body = new FormData();
      body.append('title', title.value);
      body.append('enabled', enabled.checked ? 'true' : 'false');
      body.append('volume', volume.value);
      if (file.files[0]) body.append('file', file.files[0]);
      await api('/api/admin/music', { method: 'POST', body });
      await refresh();
    } catch (err) {
      note.textContent = err.message;
    }
  }), button('Revenir au morceau d’origine', async () => {
    try {
      await api('/api/admin/music', { method: 'DELETE' });
      await refresh();
    } catch (err) {
      note.textContent = err.message;
    }
  }));
  box.append(row);
  root.append(box);
  root.append(el('h2', '', 'Vidéos'));
  const videoTitle = document.createElement('input');
  videoTitle.placeholder = 'Titre';
  const url = document.createElement('input');
  url.placeholder = 'Lien';
  const type = eventSelect('');
  const videoFile = document.createElement('input');
  videoFile.type = 'file';
  videoFile.accept = 'video/mp4,video/webm';
  root.append(line('Titre', videoTitle), line('Lien', url), line('Type', type), videoFile);
  root.append(button('Ajouter', async () => {
    const body = new FormData();
    body.append('title', JSON.stringify({ fr: videoTitle.value, en: videoTitle.value }));
    body.append('url', url.value);
    body.append('eventType', type.value);
    if (videoFile.files[0]) body.append('file', videoFile.files[0]);
    await api('/api/admin/videos', { method: 'POST', body });
    await refresh();
  }));
  (data.videos || []).forEach((item) => {
    const row = el('div', 'card');
    row.append(el('p', '', `${item.title?.fr || 'Vidéo'} · ${item.mediaType}`));
    row.append(button('Supprimer', async () => {
      await api(`/api/admin/videos/${item.id}`, { method: 'DELETE' });
      await refresh();
    }));
    root.append(row);
  });
}

function drawSocial() {
  const root = panelEl();
  root.replaceChildren(el('h2', '', 'Réseaux Sociaux'));
  (data.social || []).forEach((item) => {
    const network = document.createElement('input');
    network.value = item.network || '';
    const url = document.createElement('input');
    url.value = item.url || '';
    const card = el('article', 'card');
    card.append(line('Réseau', network), line('Lien', url));
    card.append(langs(item.label, (lang, value) => { item.label = { ...(item.label || {}), [lang]: value }; }));
    const row = el('div', 'row');
    row.append(button('Enregistrer', async () => {
      await api(`/api/admin/social/${item.id}`, { method: 'PUT', body: { network: network.value, url: url.value, label: item.label } });
      await refresh();
    }), button('Supprimer', async () => {
      await api(`/api/admin/social/${item.id}`, { method: 'DELETE' });
      await refresh();
    }));
    card.append(row);
    root.append(card);
  });
  root.append(button('Ajouter un lien', async () => {
    await api('/api/admin/social', { method: 'POST', body: { network: 'instagram', url: 'https://', label: { fr: 'Instagram', en: 'Instagram' } } });
    await refresh();
  }));
}

function drawInvitations() {
  const root = panelEl();
  const saved = data.invitations && data.invitations.items ? data.invitations.items : {};
  const catalog = window.INVITATION_CATALOG || [];
  const groups = ['mariage', 'fiancailles', 'anniversaire', 'baby-shower', 'ceremonie', 'corporate'];
  const titles = {
    mariage: 'Mariages',
    fiancailles: 'Fiançailles',
    anniversaire: 'Anniversaires',
    'baby-shower': 'Baby Showers',
    ceremonie: 'Cérémonies',
    corporate: 'Corporate'
  };
  function rowOf(item) {
    const row = saved[item.id] || {};
    return {
      visible: row.visible !== false,
      order: Number.isFinite(Number(row.order)) ? Number(row.order) : catalog.indexOf(item),
      accent: row.accent || '#D4A574',
      sample: row.sample || { names: '', date: '', time: '', place: '', message: { fr: '', en: '' }, rsvp: '' }
    };
  }
  function payload() {
    const items = {};
    catalog.forEach((item) => { items[item.id] = rowOf(item); });
    return { items };
  }
  root.replaceChildren(el('h2', '', 'Invitations'));
  const invitePage = data.pages && data.pages.invitations;
  if (invitePage && invitePage.sample) {
    const sample = invitePage.sample;
    ['names', 'date', 'time', 'place', 'rsvp'].forEach((key) => {
      const input = document.createElement('input');
      input.value = sample[key] || '';
      input.addEventListener('input', () => { sample[key] = input.value; });
      root.append(line(key, input));
    });
    root.append(langs(sample.message, (lang, value) => { sample.message = { ...(sample.message || {}), [lang]: value }; }));
    const samples = invitePage.samples || (invitePage.samples = {});
    groups.forEach((slug) => {
      const rowSample = samples[slug] || (samples[slug] = { message: { fr: '', en: '' } });
      if (!rowSample.message || typeof rowSample.message === 'string') rowSample.message = { fr: rowSample.message || '', en: '' };
      root.append(el('p', 'muted', titles[slug]));
      root.append(langs(rowSample.message, (lang, value) => { rowSample.message = { ...(rowSample.message || {}), [lang]: value }; }));
    });
    root.append(button('Enregistrer le texte par défaut', async () => {
      await api('/api/admin/pages', { method: 'PUT', body: { invitations: data.pages.invitations } });
      await refresh();
    }));
  }
  groups.forEach((slug) => {
    const block = el('section', 'card');
    block.append(el('h3', '', titles[slug]));
    const list = catalog.filter((item) => item.category === slug).sort((a, b) => rowOf(a).order - rowOf(b).order);
    list.forEach((item) => {
      const row = el('div', 'row');
      const state = rowOf(item);
      const color = document.createElement('input');
      color.type = 'color';
      color.value = state.accent || '#D4A574';
      const preset = document.createElement('input');
      preset.placeholder = 'Texte du modèle';
      preset.value = (state.sample && state.sample.names) || '';
      row.append(el('span', '', item.name), color, preset);
      row.append(button(state.visible ? 'Masquer' : 'Afficher', async () => {
        const body = payload();
        body.items[item.id].visible = !state.visible;
        await api('/api/admin/invitations', { method: 'PUT', body });
        await refresh();
      }));
      row.append(button('Monter', async () => {
        const ordered = catalog.filter((entry) => entry.category === slug).sort((a, b) => rowOf(a).order - rowOf(b).order);
        const index = ordered.findIndex((entry) => entry.id === item.id);
        if (index <= 0) return;
        const body = payload();
        const above = ordered[index - 1];
        const currentOrder = body.items[item.id].order;
        body.items[item.id].order = body.items[above.id].order;
        body.items[above.id].order = currentOrder;
        if (body.items[item.id].order === body.items[above.id].order) body.items[item.id].order -= 1;
        await api('/api/admin/invitations', { method: 'PUT', body });
        await refresh();
      }));
      row.append(button('Enregistrer', async () => {
        const body = payload();
        body.items[item.id].accent = color.value;
        body.items[item.id].sample = { ...(body.items[item.id].sample || {}), names: preset.value };
        await api('/api/admin/invitations', { method: 'PUT', body });
        await refresh();
      }));
      row.append(button('Descendre', async () => {
        const ordered = catalog.filter((entry) => entry.category === slug).sort((a, b) => rowOf(a).order - rowOf(b).order);
        const index = ordered.findIndex((entry) => entry.id === item.id);
        if (index < 0 || index >= ordered.length - 1) return;
        const body = payload();
        const below = ordered[index + 1];
        const currentOrder = body.items[item.id].order;
        body.items[item.id].order = body.items[below.id].order;
        body.items[below.id].order = currentOrder;
        if (body.items[item.id].order === body.items[below.id].order) body.items[item.id].order += 1;
        await api('/api/admin/invitations', { method: 'PUT', body });
        await refresh();
      }));
      block.append(row);
    });
    root.append(block);
  });
  const custom = el('section', 'card');
  custom.append(el('h3', '', 'Modèles personnalisés'));
  const savedCustom = data.invitations && Array.isArray(data.invitations.custom) ? data.invitations.custom : [];
  if (!savedCustom.length) custom.append(el('p', 'muted', '—'));
  savedCustom.forEach((item) => custom.append(el('p', '', item.name || item.id || '')));
  root.append(custom);
}

function drawSettings() {
  const root = panelEl();
  const settings = data.settings || {};
  const home = data.home || {};
  const name = document.createElement('input');
  name.value = settings.siteName || home.name || '';
  const likes = document.createElement('input');
  likes.type = 'checkbox';
  likes.checked = settings.likesEnabled !== false;
  const logo = document.createElement('input');
  logo.type = 'file';
  logo.accept = 'image/jpeg,image/png,image/webp';
  root.replaceChildren(el('h2', '', 'Paramètres'));
  root.append(line('Nom du site', name), line('J’aime activé', likes), logo);
  root.append(el('p', 'muted', 'Signature'));
  root.append(langs(home.tagline, (lang, value) => { home.tagline = { ...(home.tagline || {}), [lang]: value }; }));
  root.append(el('p', 'muted', 'Sous-titre'));
  root.append(langs(home.subtitle, (lang, value) => { home.subtitle = { ...(home.subtitle || {}), [lang]: value }; }));
  root.append(el('p', 'muted', 'Copyright'));
  root.append(langs(settings.copyright, (lang, value) => { settings.copyright = { ...(settings.copyright || {}), [lang]: value }; }));
  const ui = settings.ui || {};
  Object.keys(ui).forEach((key) => {
    root.append(el('p', 'muted', key));
    root.append(langs(ui[key], (lang, value) => { ui[key] = { ...(ui[key] || {}), [lang]: value }; }));
  });
  root.append(button('Enregistrer', async () => {
    const body = { siteName: name.value, likesEnabled: likes.checked, copyright: settings.copyright };
    if (settings.ui) body.ui = settings.ui;
    await api('/api/admin/settings', { method: 'PUT', body });
    await api('/api/admin/home', { method: 'PUT', body: home });
    if (logo.files[0]) {
      const body = new FormData();
      body.append('file', logo.files[0]);
      await api('/api/admin/logo', { method: 'POST', body });
    }
    await refresh();
  }));
}

function drawQr() {
  const root = panelEl();
  const image = document.createElement('img');
  image.src = '/qr.svg';
  image.alt = 'QR ellysevent.fr';
  image.width = 240;
  root.replaceChildren(el('h2', '', 'QR Code'), el('p', '', 'ellysevent.fr'), image);
}

function drawPassword() {
  const root = panelEl();
  const next = document.createElement('input');
  next.type = 'password';
  next.autocomplete = 'new-password';
  const note = el('p', 'error', '');
  root.replaceChildren(el('h2', '', 'Mot de passe'), line('Nouveau mot de passe', next), button('Changer', async () => {
    try {
      await api('/api/admin/password', { method: 'POST', body: { password: next.value } });
      note.textContent = 'Mot de passe changé.';
    } catch (err) {
      note.textContent = err.message;
    }
  }), note);
}

function draw() {
  if (panel === 'home') drawHome();
  else if (panel === 'services') drawServices();
  else if (panel === 'gallery') drawGallery();
  else if (panel === 'invitations') drawInvitations();
  else if (panel === 'reviews') drawReviews();
  else if (panel === 'bookings') drawBookings();
  else if (panel === 'contact') drawContact();
  else if (panel === 'videos') drawVideos();
  else if (panel === 'social') drawSocial();
  else if (panel === 'settings') drawSettings();
  else if (panel === 'qr') drawQr();
  else drawPassword();
  document.querySelectorAll('.side button[data-panel]').forEach((node) => {
    node.setAttribute('aria-pressed', node.dataset.panel === panel ? 'true' : 'false');
  });
}

document.querySelector('#login').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  try {
    await api('/api/admin/login', { method: 'POST', body: Object.fromEntries(new FormData(form)) });
    document.querySelector('#login').hidden = true;
    document.querySelector('#app').hidden = false;
    await refresh();
  } catch (err) {
    document.querySelector('#loginError').textContent = err.message;
  }
});

document.querySelector('#logout').addEventListener('click', async () => {
  await api('/api/admin/logout', { method: 'POST' });
  location.reload();
});

document.querySelectorAll('.side button[data-panel]').forEach((node) => {
  node.addEventListener('click', () => { panel = node.dataset.panel; draw(); });
});

api('/api/admin/content').then((payload) => {
  data = payload;
  document.querySelector('#login').hidden = true;
  document.querySelector('#app').hidden = false;
  draw();
}).catch(() => {});
