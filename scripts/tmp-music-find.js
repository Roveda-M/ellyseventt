async function names(id) {
  const r = await fetch('https://archive.org/metadata/' + id);
  const data = await r.json();
  return (data.files || []).filter((file) => /\.mp3$/i.test(file.name) && !/_sample/i.test(file.name)).map((file) => file.name);
}

async function head(url) {
  const r = await fetch(url, { method: 'HEAD' });
  console.log(r.status, r.headers.get('content-type'), r.headers.get('content-length'), url.split('/').slice(-2).join('/'));
}

(async () => {
  for (const id of ['4604wallpaperbykevinmacleod', 'matthew-c-wright-1899-november-lullaby-with-babbling-brook']) {
    const list = await names(id);
    console.log('\n#', id);
    console.log(list.slice(0, 3).join('\n'));
  }
  const urls = [
    'https://archive.org/download/jamendo-184334/01-1645915-Akashic%20Records-Harp%20_amp_%20Strings%20Orchestra%20_Wedding_.mp3',
    'https://archive.org/download/3495cheerymondaybykevinmacleod1/3495-cheery-monday-by-kevin-macleod%20(1).mp3',
    'https://archive.org/download/sonatina-in-c-minor-by-kevin-macleod-from-filmmusic-io/sonatina-in-c-minor-by-kevin-macleod-from-filmmusic-io.mp3',
    'https://archive.org/download/feelingoodbykevinmacleod1/feelin-good-by-kevin-macleod%20(1).mp3',
    'https://archive.org/download/ice-flow-by-kevin-macleod_20191009/ice-flow-by-kevin-macleod.mp3'
  ];
  for (const url of urls) await head(url);
})();
