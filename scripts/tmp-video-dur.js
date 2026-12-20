const ids = [34926854, 31501463, 31501490, 29250183, 7119943, 8015087, 7156941, 4286575, 12350310, 28572592, 39846487, 36546023];

(async () => {
  for (const id of ids) {
    try {
      const page = await fetch('https://www.pexels.com/download/video/' + id + '/', { redirect: 'manual' });
      console.log(id, page.status, page.headers.get('location') || '');
    } catch (err) {
      console.log(id, 'ERR', err.message);
    }
  }
})();
