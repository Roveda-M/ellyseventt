let content = null;

function fillChoices() {
  const type = document.querySelector('#eventType');
  const budget = document.querySelector('#budget');
  const typeValue = type.value;
  const budgetValue = budget.value;
  type.replaceChildren(new Option(t('choose'), ''));
  (content.services || []).forEach((service) => type.append(new Option(tx(service.title), service.slug)));
  budget.replaceChildren(new Option(t('choose'), ''));
  ['budget1', 'budget2', 'budget3', 'budget4', 'budget5'].forEach((key) => budget.append(new Option(t(key), t(key))));
  type.value = typeValue;
  budget.value = budgetValue;
}

function ledeText() {
  const stored = content && content.contact && content.contact.lede;
  if (stored && tx(stored)) return tx(stored);
  return LEDE[getLang()] || LEDE.fr;
}

const LEDE = {
  fr: 'Prêt à donner vie à votre événement de rêve ? Contactez notre équipe pour une consultation personnalisée et sans engagement. Nous serons ravis de discuter de votre projet et de vous proposer une création sur mesure qui reflète parfaitement votre vision.',
  en: 'Ready to bring your dream event to life? Contact our team for a personal consultation with no obligation. We will be glad to talk through your project and propose a bespoke creation that reflects your vision.'
};

function draw() {
  const lede = document.querySelector('#contactLede');
  rememberContent(content);
  if (lede) lede.textContent = ledeText();
  fillChoices();
  const contact = content.contact || {};
  const info = document.querySelector('#contactInfo');
  info.replaceChildren(
    el('h2', '', "Elly's Events"),
    el('p', '', tx(contact.address)),
    el('p', '', contact.phone || ''),
    el('p', '', contact.email || '')
  );
  (content.social || []).forEach((item) => {
    if (!item.url) {
      info.append(el('p', '', tx(item.label)));
      return;
    }
    const link = el('a', '', tx(item.label) || item.network);
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener';
    info.append(link);
  });
  const query = encodeURIComponent(contact.mapQuery || 'Lyon, France');
  document.querySelector('#map').src = `https://maps.google.com/maps?q=${query}&z=12&output=embed`;
}

async function start() {
  document.querySelector('#year').textContent = new Date().getFullYear();
  await window.ellyI18n;
  content = await loadContent();
  bindLang(draw);
  draw();
  document.querySelector('#bookForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    const response = await fetch('/api/reservations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const payload = await response.json().catch(() => ({}));
    document.querySelector('#bookNote').textContent = response.ok ? t('sentBooking') : (payload.error || 'Erreur');
    if (response.ok) event.currentTarget.reset();
    if (response.ok) fillChoices();
  });
}

start();
