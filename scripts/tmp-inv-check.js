const fs = require('fs');

function val(key) {
  const line = fs.readFileSync('.env', 'utf8').split(/\r?\n/).find((row) => row.startsWith(`${key}=`));
  return line ? line.slice(key.length + 1).trim() : '';
}

async function main() {
  const login = await fetch('http://127.0.0.1:4007/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: val('ADMIN_EMAIL') || 'info@ellysevent.fr', password: val('ADMIN_PASSWORD') })
  });
  const token = String(login.headers.get('set-cookie') || '').split(';')[0];
  console.log('login', login.status);
  const put = await fetch('http://127.0.0.1:4007/api/admin/invitations', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: token },
    body: JSON.stringify({ items: { 'classique-dore': { visible: false, order: 4 }, 'royal-luxe': { visible: true, order: 0 } } })
  });
  console.log('put', put.status);
  const content = await (await fetch('http://127.0.0.1:4007/api/content')).json();
  const hidden = content.invitations && content.invitations.items['classique-dore'];
  console.log('hidden', !!(hidden && hidden.visible === false), 'custom', Array.isArray(content.invitations.custom));
  const back = await fetch('http://127.0.0.1:4007/api/admin/invitations', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: token },
    body: JSON.stringify({ items: {} })
  });
  console.log('restore', back.status);
  const page = await (await fetch('http://127.0.0.1:4007/invitations')).text();
  console.log('page', page.includes('Nos Invitations') && page.includes('id="printBtn"'));
  const services = await (await fetch('http://127.0.0.1:4007/services')).text();
  console.log('services-link', services.includes('href="/invitations"') && services.includes('id="serviceTabs"'));
  const home = await (await fetch('http://127.0.0.1:4007/')).text();
  console.log('home-link', home.includes('href="/invitations"') && home.includes('id="heroTitle"'));
  const gallery = await (await fetch('http://127.0.0.1:4007/galerie')).text();
  console.log('gallery', gallery.includes('id="gallery"') && gallery.includes('href="/invitations"'));
  const contact = await (await fetch('http://127.0.0.1:4007/contact')).text();
  console.log('contact', contact.includes('id="bookForm"') && contact.includes('href="/invitations"'));
}

main().catch((error) => {
  console.error('fail', error.message);
  process.exit(1);
});
