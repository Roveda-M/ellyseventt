const fs = require('fs');

function val(key) {
  const line = fs.readFileSync('.env', 'utf8').split(/\r?\n/).find((row) => row.startsWith(`${key}=`));
  return line ? line.slice(key.length + 1).trim() : '';
}

async function main() {
  const login = await fetch('http://127.0.0.1:4007/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'info@ellysevent.fr', password: val('ADMIN_PASSWORD') })
  });
  const token = String(login.headers.get('set-cookie') || '').split(';')[0];
  const headers = { 'Content-Type': 'application/json', Cookie: token };
  const admin = await (await fetch('http://127.0.0.1:4007/api/admin/content', { headers })).json();
  if (admin.home.heroTitle && admin.home.heroTitle.fr === "Elly's Events") {
    admin.home.heroTitle = { fr: "ELLY'S EVENTS", en: "ELLY'S EVENTS" };
    const put = await fetch('http://127.0.0.1:4007/api/admin/home', { method: 'PUT', headers, body: JSON.stringify(admin.home) });
    console.log(put.status);
  }
  const seen = await (await fetch('http://127.0.0.1:4007/api/content')).json();
  console.log(seen.home.heroTitle.fr, seen.home.introTitle.fr.slice(0, 20));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
