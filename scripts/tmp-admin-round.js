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
  const headers = { 'Content-Type': 'application/json', Cookie: token };
  const admin = await (await fetch('http://127.0.0.1:4007/api/admin/content', { headers })).json();
  const put = await fetch('http://127.0.0.1:4007/api/admin/settings', {
    method: 'PUT',
    headers,
    body: JSON.stringify({ siteName: 'Elly Test', likesEnabled: false, copyright: admin.settings.copyright })
  });
  const seen = await (await fetch('http://127.0.0.1:4007/api/content')).json();
  const back = await fetch('http://127.0.0.1:4007/api/admin/settings', {
    method: 'PUT',
    headers,
    body: JSON.stringify({ siteName: "ELLY'S EVENTS", likesEnabled: true, copyright: admin.settings.copyright })
  });
  const service = admin.services.find((item) => item.slug === 'mariage');
  const saved = await fetch(`http://127.0.0.1:4007/api/admin/services/${service.id}`, {
    method: 'PUT',
    headers,
    body: JSON.stringify({ title: service.title, description: service.description, page: service.page })
  });
  console.log(JSON.stringify({
    login: login.status,
    put: put.status,
    nameDuring: seen.settings.siteName,
    likesDuring: seen.settings.likesEnabled,
    back: back.status,
    serviceSave: saved.status,
    panels: ['home', 'services', 'gallery', 'invitations', 'settings'].length
  }));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
