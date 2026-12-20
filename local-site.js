function L(fr, en) {
  return { fr, en };
}

const eventTypes = [
  { slug: 'mariage', title: L('Mariages', 'Weddings') },
  { slug: 'fiancailles', title: L('Fiançailles', 'Engagements') },
  { slug: 'anniversaire', title: L('Anniversaires', 'Birthdays') },
  { slug: 'baby-shower', title: L('Baby Showers', 'Baby Showers') },
  { slug: 'ceremonie', title: L('Cérémonies', 'Ceremonies') },
  { slug: 'corporate', title: L('Événements Corporate', 'Corporate events') }
];

function service(slug, sort, title, description) {
  return {
    id: slug,
    slug,
    title,
    description,
    sortOrder: sort,
    visible: true
  };
}

function localSiteContent() {
  const placeholder = L('Texte à venir.', 'Text to come.');
  return {
    home: {
      name: "Elly's Events",
      tagline: L('Ton Style, Notre Magie', 'Your Style, Our Magic'),
      subtitle: L('Mariages luxueux et design sur mesure', 'Luxury weddings and bespoke design'),
      description: L(
        'Décoration de mariages, fiançailles, anniversaires, baby showers et cérémonies',
        'Decoration for weddings, engagements, birthdays, baby showers and ceremonies'
      ),
      heroTitle: L("Elly's Events", "Elly's Events"),
      heroSubtitle: L('Ton Style, Notre Magie', 'Your Style, Our Magic'),
      introTitle: L('Chaque détail, une émotion', 'Every detail, one emotion'),
      introBody: placeholder,
      heroVideoUrl: '',
      heroImages: []
    },
    services: eventTypes.map((item, index) => service(item.slug, index + 1, item.title, placeholder)),
    gallery: [],
    videos: [],
    reviews: [],
    contact: {
      phone: '+33 6 67 27 98 84',
      email: 'info@ellysevent.fr',
      address: L('Lyon, France', 'Lyon, France'),
      website: 'https://ellysevent.fr',
      mapQuery: 'Lyon, France',
      instagram: 'https://www.instagram.com/Tixhe_decor/',
      tiktok: 'https://www.tiktok.com/@Tixhedecor',
      facebook: ''
    },
    social: [
      { id: 'instagram', network: 'instagram', url: 'https://www.instagram.com/Tixhe_decor/', label: L('Instagram', 'Instagram') },
      { id: 'tiktok', network: 'tiktok', url: 'https://www.tiktok.com/@Tixhedecor', label: L('TikTok', 'TikTok') },
      { id: 'facebook', network: 'facebook', url: '', label: L('Tixhe decor', 'Tixhe decor') }
    ]
  };
}

module.exports = { localSiteContent, eventTypes };
