function L(fr, en) {
  return { fr, en };
}

const lines = {
  mariage: L('Des mises en scène féeriques pour le plus beau jour de votre vie', 'Fairytale settings for the most beautiful day of your life'),
  fiancailles: L('Célébrez votre engagement avec une élégance raffinée', 'Celebrate your engagement with refined elegance'),
  anniversaire: L('Des célébrations mémorables, à la hauteur de chaque année', 'Memorable celebrations, worthy of every year'),
  'baby-shower': L('Des moments de douceur et de joie pour accueillir la vie', 'Gentle, joyful moments to welcome a new life'),
  ceremonie: L('Des décors majestueux pour vos moments les plus solennels', 'Majestic settings for your most solemn moments'),
  corporate: L("Des événements d'entreprise qui marquent les esprits", 'Company events that stay in the mind')
};

const homePatch = {
  introTitle: L("L'Art de la Décoration Événementielle", 'The Art of Event Decoration'),
  introBody: L(
    "Depuis notre création, Elly's Events s'est imposé comme une référence incontournable dans l'univers de la décoration événementielle de luxe à Lyon et dans toute la France. Notre maison allie savoir-faire artisanal, créativité sans limite et une attention méticuleuse aux moindres détails pour transformer chaque événement en une expérience inoubliable. Chaque création est unique, pensée et réalisée sur mesure pour refléter l'essence même de vos rêves.",
    'Since we began, Elly\'s Events has become a reference for luxury event decoration in Lyon and across France. Our house brings together craftsmanship, boundless creativity and meticulous care for every detail, so each event becomes an unforgettable experience. Every creation is unique, designed and made to measure to reflect the very essence of your dreams.'
  ),
  aboutTitle: L('Notre Maison', 'Our House'),
  aboutBody: L(
    "Fondée avec la passion de créer des moments d'exception, Elly's Events est née de la conviction que chaque événement mérite une touche de magie. Basée à Lyon, au cœur de la France, notre maison de décoration événementielle réunit une équipe de créateurs talentueux, de fleuristes d'art et de scénographes passionnés. Notre philosophie est simple : votre style, notre magie. Nous écoutons vos envies, comprenons votre vision et la transformons en une réalité qui dépasse vos attentes. Chaque projet est une œuvre unique, réalisée avec des matériaux nobles, un sens aigu de l'esthétique et un engagement total envers l'excellence.",
    'Founded with a passion for exceptional moments, Elly\'s Events was born from the belief that every event deserves a touch of magic. Based in Lyon, in the heart of France, our event decoration house brings together talented designers, artist florists and passionate set designers. Our philosophy is simple: your style, our magic. We listen to your wishes, understand your vision and turn it into a reality that goes beyond your expectations. Each project is a unique work, made with noble materials, a sharp sense of beauty and a total commitment to excellence.'
  ),
  servicesTitle: L('Nos services', 'Our services'),
  servicesLink: L('Découvrir nos services', 'Discover our services'),
  galleryTitle: L('Nos Réalisations', 'Our work'),
  galleryLink: L('Voir la galerie complète', 'View the full gallery'),
  reviewsTitle: L('Ce que disent nos clients', 'What our clients say'),
  reviewsLink: L('Voir tous les avis', 'View all reviews'),
  ctaTitle: L('Prêt à créer votre événement de rêve ?', 'Ready to create your dream event?'),
  ctaText: L('Contactez-nous pour une consultation personnalisée', 'Contact us for a personal consultation'),
  ctaBtn: L('Réserver maintenant', 'Reserve now'),
  linksLabel: L('Liens rapides', 'Quick links'),
  contactLabel: L('Contact', 'Contact'),
  quotes: [
    { name: 'Camille', text: L('Chaque détail était juste, du premier tissu à la dernière bougie.', 'Every detail was right, from the first fabric to the last candle.') },
    { name: 'Inès', text: L('La salle était lumineuse, calme, et entièrement à notre image.', 'The room was luminous, calm, and entirely ours.') },
    { name: 'Léa', text: L('Une organisation précise, et une décoration que nos invités regardaient encore.', 'Precise planning, and a setting our guests kept looking at.') }
  ]
};

function shot(url, alt) {
  return { url, alt };
}

const servicePages = {
  mariage: {
    heading: L('Mariages de Prestige', 'Prestige Weddings'),
    lead: L(
      "Chez Elly's Events, nous croyons que chaque mariage mérite d'être exceptionnel. Notre équipe de décorateurs passionnés crée des univers sur mesure — des arches florales monumentales aux centres de table les plus délicats, des drapés de soie aux installations lumineuses féeriques. Nous travaillons avec les meilleurs artisans et fleuristes de la région lyonnaise pour garantir une qualité irréprochable. Du premier rendez-vous jusqu'au dernier pétale de rose, nous sommes à vos côtés pour faire de votre mariage un chef-d'œuvre.",
      "At Elly's Events, we believe every wedding deserves to be exceptional. Our team of passionate decorators creates bespoke worlds — from monumental floral arches to the most delicate centrepieces, from silk draping to fairytale lighting. We work with the finest artisans and florists in the Lyon region to guarantee impeccable quality. From the first meeting to the last rose petal, we stay beside you so your wedding becomes a masterpiece."
    ),
    points: {
      fr: ['Conception et design personnalisé de la décoration complète', 'Arches florales, centres de table et compositions sur mesure', 'Drapés, voilages et mise en lumière scénographique', 'Coordination avec les prestataires (traiteur, DJ, photographe)', 'Installation et démontage le jour J', "Consultation illimitée avant l'événement"],
      en: ['Personal design of the full decoration', 'Floral arches, centrepieces and bespoke arrangements', 'Draping, veils and scenic lighting', 'Coordination with vendors (caterer, DJ, photographer)', 'Setup and takedown on the day', 'Unlimited consultation before the event']
    },
    main: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1400&q=80',
    mainAlt: 'Salle de réception de mariage',
    shots: [shot('https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=700&q=80', 'Table de mariage'), shot('https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=700&q=80', 'Bouquet de fleurs'), shot('https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=700&q=80', 'Composition florale'), shot('https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=700&q=80', 'Décoration de luxe')],
    videos: ['https://videos.pexels.com/video-files/31501495/13430945_1920_1080_60fps.mp4', 'https://videos.pexels.com/video-files/28572592/12423709_1920_1080_25fps.mp4'],
    music: 'https://archive.org/download/jamendo-184334/01-1645915-Akashic%20Records-Harp%20_amp_%20Strings%20Orchestra%20_Wedding_.mp3',
    musicName: L('Musique : harpe et cordes', 'Music: harp and strings')
  },
  fiancailles: {
    heading: L('Fiançailles Inoubliables', 'Unforgettable Engagements'),
    lead: L(
      "Le moment où deux âmes s'unissent mérite un cadre à la hauteur de cette promesse. Elly's Events conçoit des décors intimes et élégants qui subliment votre demande en mariage ou votre fête de fiançailles. Des compositions florales romantiques aux ambiances tamisées, chaque détail est pensé pour créer une atmosphère magique et émouvante. Nous transformons vos rêves en réalité avec grâce et sophistication.",
      "The moment two people make a promise deserves a setting worthy of it. Elly's Events designs intimate, elegant decor that elevates your proposal or engagement party. From romantic florals to soft lighting, every detail is chosen to create a magical, moving atmosphere. We turn your dreams into reality with grace and sophistication."
    ),
    points: {
      fr: ['Décoration thématique personnalisée', 'Compositions florales romantiques', 'Mise en scène pour la demande en mariage', 'Ambiance lumineuse et musicale', 'Service de photographie décorative'],
      en: ['Personal themed decoration', 'Romantic floral arrangements', 'Staging for the proposal', 'Light and musical atmosphere', 'Decorative photography styling']
    },
    main: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1400&q=80',
    mainAlt: 'Fleurs et bagues de fiançailles',
    shots: [shot('https://images.unsplash.com/photo-1519741497674-611481863552?w=700&q=80', 'Bouquet'), shot('https://images.unsplash.com/photo-1563292749-0e070ca58b29?w=700&q=80', 'Verres et fleurs'), shot('https://images.unsplash.com/photo-1559373098-518914f1c315?w=700&q=80', 'Centre de table'), shot('https://images.unsplash.com/photo-1478146059778-26028b07395a?w=700&q=80', 'Table élégante')],
    videos: ['https://videos.pexels.com/video-files/7707326/7707326-hd_1920_1080_25fps.mp4', 'https://videos.pexels.com/video-files/12350310/12350310-hd_1920_1080_24fps.mp4'],
    music: 'https://archive.org/download/4604wallpaperbykevinmacleod/4604-wallpaper-by-kevin-macleod.mp3',
    musicName: L('Musique : instrumentale douce', 'Music: soft instrumental')
  },
  anniversaire: {
    heading: L("Anniversaires d'Exception", 'Exceptional Birthdays'),
    lead: L(
      "Qu'il s'agisse d'un anniversaire intime ou d'une grande célébration, Elly's Events apporte à chaque fête une touche de luxe et d'originalité. Nos thèmes créatifs, nos installations spectaculaires et notre souci du détail font de chaque anniversaire un événement unique. Des ballons d'artiste aux gâteaux sur mesure, des photobooth élégants aux tables somptueuses — nous créons des souvenirs qui durent toute une vie.",
      "Whether it is an intimate birthday or a grand celebration, Elly's Events brings a touch of luxury and originality to every party. Our creative themes, spectacular installations and care for detail make each birthday unique. From artist balloons to bespoke cakes, from elegant photo booths to sumptuous tables — we create memories that last a lifetime."
    ),
    points: {
      fr: ['Thèmes créatifs et personnalisés', 'Décoration de table et de salle complète', 'Ballons artistiques et installations spéciales', 'Coin photobooth décoré', 'Gâteaux et desserts sur mesure (en partenariat)'],
      en: ['Creative, personal themes', 'Full table and room decoration', 'Artistic balloons and special installations', 'A decorated photo booth corner', 'Bespoke cakes and desserts (with partners)']
    },
    main: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1400&q=80',
    mainAlt: "Célébration d'anniversaire",
    shots: [shot('https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=700&q=80', 'Salle décorée'), shot('https://images.unsplash.com/photo-1478146059778-26028b07395a?w=700&q=80', 'Table de fête'), shot('https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=700&q=80', 'Fleurs'), shot('https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=700&q=80', 'Détail lumineux')],
    videos: ['https://videos.pexels.com/video-files/8015087/8015087-hd_1920_1080_25fps.mp4', 'https://videos.pexels.com/video-files/7156941/7156941-uhd_3840_2160_25fps.mp4'],
    music: 'https://archive.org/download/3495cheerymondaybykevinmacleod1/3495-cheery-monday-by-kevin-macleod%20(1).mp3',
    musicName: L('Musique : instrumentale légère', 'Music: light instrumental')
  },
  'baby-shower': {
    heading: L('Baby Showers Enchantées', 'Enchanted Baby Showers'),
    lead: L(
      "Accueillir une nouvelle vie est un moment de pure magie. Elly's Events crée des baby showers tendres et raffinées, dans des tonalités douces et des décors féeriques. Des guirlandes délicates aux centres de table adorables, des coins cadeaux élégants aux murs de ballons — chaque élément est choisi avec amour pour célébrer ce moment si précieux.",
      "Welcoming a new life is a moment of pure magic. Elly's Events creates tender, refined baby showers in soft tones and fairytale settings. From delicate garlands to charming centrepieces, from elegant gift corners to balloon walls — every element is chosen with care to celebrate this precious moment."
    ),
    points: {
      fr: ['Décoration thématique douce et raffinée', 'Mur de ballons et guirlandes', 'Table de cadeaux et corner souvenirs', 'Sweet table décorée', 'Personnalisation avec le prénom du bébé'],
      en: ['Soft, refined themed decoration', 'Balloon wall and garlands', 'Gift table and memory corner', 'A decorated sweet table', "Personalisation with the baby's name"]
    },
    main: 'https://images.unsplash.com/photo-1768776183122-95c7d3adbf3e?w=1400&q=80',
    mainAlt: 'Lettres lumineuses BABY et ballons',
    shots: [shot('https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=700&q=80', 'Ballons de fête'), shot('https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=700&q=80', 'Fleurs douces'), shot('https://images.unsplash.com/photo-1478146059778-26028b07395a?w=700&q=80', 'Table dressée'), shot('https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=700&q=80', 'Détail floral')],
    videos: ['https://videos.pexels.com/video-files/7119943/7119943-hd_1080_1920_25fps.mp4', 'https://videos.pexels.com/video-files/7583171/7583171-hd_1920_1080_25fps.mp4'],
    music: 'https://archive.org/download/matthew-c-wright-1899-november-lullaby-with-babbling-brook/November%20Lullaby%20(with%20Babbling%20Brook).mp3',
    musicName: L('Musique : berceuse instrumentale', 'Music: instrumental lullaby')
  },
  ceremonie: {
    heading: L('Cérémonies Majestueuses', 'Majestic Ceremonies'),
    lead: L(
      "Les grandes occasions méritent un décor à leur mesure. Qu'il s'agisse d'une cérémonie religieuse, d'un baptême, d'une communion ou d'un événement officiel, Elly's Events apporte prestige et élégance à chaque moment solennel. Nos installations respectent la gravité de l'occasion tout en y ajoutant une beauté incomparable.",
      "Great occasions deserve a setting to match. Whether it is a religious ceremony, a christening, a communion or an official event, Elly's Events brings prestige and elegance to every solemn moment. Our installations respect the gravity of the occasion while adding incomparable beauty."
    ),
    points: {
      fr: ['Décoration florale pour lieux de culte et salles', 'Drapés et mise en scène solennelle', "Installation de jour et éclairage d'ambiance", 'Coordination avec les officiants', 'Accessoires décoratifs (bougies, rubans, compositions)'],
      en: ['Floral decoration for places of worship and halls', 'Draping and solemn staging', 'Daytime installation and ambient lighting', 'Coordination with officiants', 'Decorative accessories (candles, ribbons, arrangements)']
    },
    main: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=1400&q=80',
    mainAlt: 'Cérémonie en extérieur',
    shots: [shot('https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=700&q=80', 'Tente de cérémonie'), shot('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=700&q=80', 'Lieu de réception'), shot('https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=700&q=80', 'Fleurs de cérémonie'), shot('https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=700&q=80', 'Table après la cérémonie')],
    videos: ['https://videos.pexels.com/video-files/29250183/12620940_1920_1080_25fps.mp4', 'https://videos.pexels.com/video-files/5032277/5032277-hd_1920_1080_25fps.mp4'],
    music: 'https://archive.org/download/sonatina-in-c-minor-by-kevin-macleod-from-filmmusic-io/sonatina-in-c-minor-by-kevin-macleod-from-filmmusic-io.mp3',
    musicName: L('Musique : classique instrumentale', 'Music: classical instrumental')
  },
  corporate: {
    heading: L('Événements Corporate de Prestige', 'Prestige Corporate Events'),
    lead: L(
      "Elly's Events accompagne les entreprises dans la création d'événements professionnels mémorables. Lancements de produits, galas, séminaires, soirées de fin d'année — nous concevons des décors qui reflètent l'image et les valeurs de votre marque avec sophistication. Notre expertise en scénographie événementielle garantit un impact visuel fort et une expérience unique pour vos invités et collaborateurs.",
      "Elly's Events supports companies in creating memorable professional events. Product launches, galas, seminars, end-of-year evenings — we design settings that reflect your brand's image and values with sophistication. Our event scenography guarantees a strong visual impact and a unique experience for your guests and teams."
    ),
    points: {
      fr: ['Scénographie et branding événementiel', 'Décoration de salles de conférence et de gala', "Installations sur mesure aux couleurs de l'entreprise", 'Signalétique élégante et personnalisée', 'Gestion complète de la décoration de A à Z'],
      en: ['Event scenography and branding', 'Conference and gala room decoration', "Bespoke installations in the company's colours", 'Elegant, personal signage', 'Full decoration management from start to finish']
    },
    main: 'https://images.unsplash.com/photo-1772404245181-3701c768fe06?w=1400&q=80',
    mainAlt: 'Table dressée pour un événement',
    shots: [shot('https://images.unsplash.com/photo-1653821355226-6def361cc7ab?w=700&q=80', 'Dîner de réception'), shot('https://images.unsplash.com/photo-1563292749-0e070ca58b29?w=700&q=80', 'Verres et centre de table'), shot('https://images.unsplash.com/photo-1648297346835-8a7f7dd44528?w=700&q=80', 'Longue table fleurie'), shot('https://images.unsplash.com/photo-1559373098-518914f1c315?w=700&q=80', 'Bougies et fleurs')],
    videos: ['https://videos.pexels.com/video-files/8247208/8247208-hd_1920_1080_25fps.mp4', 'https://videos.pexels.com/video-files/8247213/8247213-hd_1920_1080_25fps.mp4'],
    music: 'https://archive.org/download/feelingoodbykevinmacleod1/feelin-good-by-kevin-macleod%20(1).mp3',
    musicName: L('Musique : instrumentale moderne', 'Music: modern instrumental')
  }
};

const pages = {
  services: {
    title: L('Nos Services', 'Our Services'),
    sub: L('Des événements sur mesure, créés avec passion', 'Bespoke events, created with passion'),
    offer: L('Ce que nous offrons', 'What we offer'),
    book: L('Réserver ce service', 'Book this service'),
    film: L('Vidéo', 'Video'),
    links: L('Liens', 'Links'),
    contact: L('Contact', 'Contact')
  },
  gallery: {
    title: L('Notre Galerie', 'Our Gallery'),
    sub: L('Découvrez nos créations les plus prestigieuses', 'Discover our most prestigious creations'),
    empty: L('Aucune photo pour cette sélection', 'No photos for this selection'),
    videos: L('Nos Vidéos', 'Our Videos'),
    ctaTitle: L('Vous aimez ce que vous voyez ?', 'Do you like what you see?'),
    ctaText: L('Contactez-nous pour créer votre propre événement', 'Contact us to create your own event'),
    ctaBtn: L('Demander un devis', 'Request a quote'),
    links: L('Liens', 'Links')
  },
  invitations: {
    title: L('Nos Invitations', 'Our Invitations'),
    sub: L('Des faire-part élégants et personnalisés pour chaque occasion', 'Elegant, personal stationery for every occasion'),
    empty: L('Aucun modèle pour cette sélection', 'No templates for this selection'),
    full: L('Aperçu plein écran', 'Full-screen preview'),
    print: L('Imprimer / Télécharger PDF', 'Print / Download PDF'),
    links: L('Liens', 'Links'),
    sample: {
      names: 'Camille & Julien',
      date: '2026-06-14',
      time: '16:00',
      place: 'Lyon',
      message: L("M. et Mme Laurent ont l'honneur de vous inviter au mariage de", 'Mr and Mrs Laurent request the honour of your presence at the marriage of'),
      rsvp: '+33 6 67 27 98 84'
    },
    samples: {
      mariage: {
        names: 'Camille & Julien',
        date: '2026-06-14',
        time: '16:00',
        place: 'Lyon',
        message: L("M. et Mme Laurent ont l'honneur de vous inviter au mariage de", 'Mr and Mrs Laurent request the honour of your presence at the marriage of'),
        rsvp: '+33 6 67 27 98 84'
      },
      fiancailles: {
        names: 'Camille & Julien',
        date: '2026-09-12',
        time: '19:00',
        place: 'Lyon',
        message: L('Avec joie, nous vous annonçons nos fiançailles', 'With joy, we announce our engagement'),
        rsvp: '+33 6 67 27 98 84'
      },
      anniversaire: {
        names: 'Camille',
        date: '2026-04-18',
        time: '20:00',
        place: 'Lyon',
        message: L('Camille fête ses 30 ans ! Venez célébrer avec nous', 'Camille is turning 30! Come celebrate with us'),
        rsvp: '+33 6 67 27 98 84'
      },
      'baby-shower': {
        names: 'Camille',
        date: '2026-05-03',
        time: '15:00',
        place: 'Lyon',
        message: L("Un petit miracle arrive… Venez célébrer l'arrivée de bébé Camille", 'A little miracle is on the way… Come celebrate baby Camille'),
        rsvp: '+33 6 67 27 98 84'
      },
      ceremonie: {
        names: 'Camille & Julien',
        date: '2026-06-14',
        time: '11:00',
        place: 'Lyon',
        message: L('Vous êtes cordialement invité(e) à la cérémonie de', 'You are cordially invited to the ceremony of'),
        rsvp: '+33 6 67 27 98 84'
      },
      corporate: {
        names: 'Maison Elly',
        date: '2026-10-08',
        time: '18:30',
        place: 'Lyon',
        message: L('Maison Elly a le plaisir de vous convier à', 'Maison Elly is pleased to invite you to'),
        rsvp: 'info@ellysevent.fr'
      }
    }
  }
};

const contactLede = L(
  'Prêt à donner vie à votre événement de rêve ? Contactez notre équipe pour une consultation personnalisée et sans engagement. Nous serons ravis de discuter de votre projet et de vous proposer une création sur mesure qui reflète parfaitement votre vision.',
  'Ready to bring your dream event to life? Contact our team for a personal consultation with no obligation. We will be glad to talk through your project and propose a bespoke creation that reflects your vision.'
);

const settingsSeed = {
  siteName: "ELLY'S EVENTS",
  logoUrl: '',
  likesEnabled: true,
  copyright: L("© 2024 Elly's Events. Tous droits réservés.", "© 2024 Elly's Events. All rights reserved.")
};

module.exports = { lines, homePatch, servicePages, pages, contactLede, settingsSeed };
