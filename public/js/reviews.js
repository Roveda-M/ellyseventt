let content = null;

function likedKey(id) {
  return `elly-like-${id}`;
}

function draw() {
  const list = document.querySelector('#reviews');
  list.replaceChildren();
  const reviews = content.reviews || [];
  if (!reviews.length) {
    list.append(el('p', 'note', t('emptyReviews')));
    return;
  }
  reviews.forEach((review) => {
    const card = el('article', 'card review');
    card.append(el('strong', '', review.name));
    card.append(el('div', '', stars(review.rating)));
    card.append(el('p', '', tx(review.body)));
    if (!(content.settings && content.settings.likesEnabled === false)) {
      const like = el('button', 'heart', `♡ ${review.likes || 0}`);
      like.type = 'button';
      like.addEventListener('click', async () => {
        if (localStorage.getItem(likedKey(review.id))) return;
        const response = await fetch(`/api/reviews/${review.id}/like`, { method: 'POST' });
        const payload = await response.json();
        if (!response.ok) return;
        localStorage.setItem(likedKey(review.id), '1');
        review.likes = payload.likes;
        like.textContent = `♡ ${payload.likes}`;
      });
      card.append(like);
    }
    list.append(card);
  });
}

async function start() {
  document.querySelector('#year').textContent = new Date().getFullYear();
  await window.ellyI18n;
  content = await loadContent();
  rememberContent(content);
  bindLang(draw);
  draw();
  document.querySelector('#reviewForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    const response = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const payload = await response.json().catch(() => ({}));
    document.querySelector('#reviewNote').textContent = response.ok ? t('sentReview') : (payload.error || 'Erreur');
    if (response.ok) event.currentTarget.reset();
  });
}

start();
