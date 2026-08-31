export const CLUB_INFO = {
  name: 'Otaku ESGIS',
  school: 'ESGIS Cotonou, Bénin',
  president: 'Lorie (L3 Architecture Logicielle)',
  whatsappCommunityLink: 'https://chat.whatsapp.com/G8YZjbt2gIv98Trg7prLFv',
  whatsappTreasurerNumber: '2290191322550',
  membershipFee: 2000,
  currency: 'FCFA',
  academicYear: '2026 - 2027',
};

export const POLES = [
  {
    id: 'cosplay',
    shortName: 'Cosplay & Création',
    title: 'Pôle Cosplay, Craft & Dessin',
    badge: 'ATELIER CRÉATIF',
    color: '#ff4d4d',
    bgPostit: '#fff9c4',
    lead: 'Responsable Pôle Créa & Couture',
    schedule: 'Mercredi • 15h00 - 17h30 (Salle B2)',
    summary:
      'Conception d’armures en mousse EVA, couture d’uniformes, maquillage FX, dessin manga et préparation des défilés inter-écoles à Cotonou.',
    activities: [
      'Atelier patronage & fabrication d’accessoires (katanas, masques, props)',
      'Sessions croquis & chara-design papier / tablette',
      'Coaching prestance scénique & shooting photo cosplay sur le campus',
    ],
  },
  {
    id: 'gaming',
    shortName: 'Gaming & E-Sport',
    title: 'Pôle Gaming & Tournois E-Sport',
    badge: 'ARÈNE COMPÉTITIVE',
    color: '#2d5da1',
    bgPostit: '#ffffff',
    lead: 'Responsable Ligues & Tournois',
    schedule: 'Vendredi • 14h30 - 18h00 (Labo & Amphithéâtre)',
    summary:
      'Tournois Naruto Storm Connections, Tekken 8, EA FC, Brawlhalla et Mobile Legends avec classements inter-filières et cashprizes financés par le club.',
    activities: [
      'Ligue mensuelle ESGIS Cup (1v1 & équipes de 3)',
      'Sessions Free-Play détente entre les cours sur consoles & PC',
      'Organisation de matchs amicaux contre les autres universités de Cotonou',
    ],
  },
  {
    id: 'anime',
    shortName: 'Manga / Anime & Projections',
    title: 'Pôle Culture Manga, Anime & Projections',
    badge: 'CINÉ-CLUB & DÉBATS',
    color: '#2d2d2d',
    bgPostit: '#fff9c4',
    lead: 'Responsable Projections & Médiathèque',
    schedule: 'Samedi • 10h00 - 13h00 (Grand Amphi ESGIS)',
    summary:
      'Projections grand écran de films d’animation et d’épisodes cultes, débats théoriques, blind-tests openings et bourse d’échange de tomes manga.',
    activities: [
      'Ciné-Otaku mensuel sur vidéoprojecteur (Ghibli, Shonen, Seinen)',
      'Blind-tests OST, quiz culture japonaise & débats sans filtre',
      'Bibliothèque partagée de mangas entre membres cotisants',
    ],
  },
];

export const INITIAL_EVENTS = [
  {
    id: 'evt-1',
    title: 'Tournoi Inaugural : Naruto Storm & Tekken 8',
    pole: 'Gaming & E-Sport',
    poleId: 'gaming',
    date: 'Vendredi 18 Déc. 2026',
    time: '15h00',
    location: 'Hall Principal ESGIS Cotonou',
    maxSpots: 32,
    takenSpots: 24,
    description:
      'Affronte les meilleurs joueurs du campus en élimination directe. Manettes fournies, ambiance garantie !',
  },
  {
    id: 'evt-2',
    title: 'Projection Spéciale : Jujutsu Kaisen & Blind-Test OST',
    pole: 'Manga / Anime & Projections',
    poleId: 'anime',
    date: 'Samedi 19 Déc. 2026',
    time: '10h30',
    location: 'Amphithéâtre A — ESGIS',
    maxSpots: 60,
    takenSpots: 43,
    description:
      'Diffusion grand écran suivie d’un blind-test musical par équipes avec lots manga à gagner.',
  },
  {
    id: 'evt-3',
    title: 'Workshop Craft : Fabriquer un bandeau & kunai en mousse EVA',
    pole: 'Cosplay & Création',
    poleId: 'cosplay',
    date: 'Mercredi 23 Déc. 2026',
    time: '15h30',
    location: 'Salle Créa B2',
    maxSpots: 20,
    takenSpots: 14,
    description:
      'Initiation pratique aux matériaux cosplay accessibles à Cotonou. Matériel de base fourni par la caisse du club.',
  },
  {
    id: 'evt-4',
    title: 'Soirée Quiz Culture Japonaise & Échange de Tomes',
    pole: 'Manga / Anime & Projections',
    poleId: 'anime',
    date: 'Samedi 09 Jan. 2027',
    time: '11h00',
    location: 'Espace Étudiant ESGIS',
    maxSpots: 40,
    takenSpots: 19,
    description:
      'Ramène tes mangas déjà lus pour les échanger et teste tes connaissances sur 50 œuvres cultes.',
  },
];

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: 'Ton samedi idéal sur le campus ESGIS ressemble à quoi ?',
    options: [
      { text: 'Enchaîner les combos jusqu’à devenir champion du tournoi', pole: 'gaming' },
      { text: 'Coudre, peindre et peaufiner un accessoire ou un dessin', pole: 'cosplay' },
      { text: 'Débattre pendant 2h sur la fin d’un arc devant un bon anime', pole: 'anime' },
    ],
  },
  {
    id: 2,
    question: 'Quel objet ne quitte jamais ton sac de cours ?',
    options: [
      { text: 'Un carnet de croquis, des feutres ou des ciseaux de précision', pole: 'cosplay' },
      { text: 'Un tome de manga ou des écouteurs avec une playlist d’openings', pole: 'anime' },
      { text: 'Une manette, un chargeur rapide ou une souris gaming', pole: 'gaming' },
    ],
  },
  {
    id: 3,
    question: 'Face à un boss impossible, quelle est ta stratégie ?',
    options: [
      { text: 'J’analyse ses patterns et je tryhard jusqu’au Perfect', pole: 'gaming' },
      { text: 'Je fabrique moi-même l’arme ou le gadget qui fait la différence', pole: 'cosplay' },
      { text: 'Je me souviens d’un flashback stratégique vu dans un animé', pole: 'anime' },
    ],
  },
  {
    id: 4,
    question: 'Comment veux-tu contribuer au club cette année ?',
    options: [
      { text: 'Préparer les décors, affiches et défilés cosplay du salon', pole: 'cosplay' },
      { text: 'Arbitrer les matchs, gérer les brackets et défier les rivaux', pole: 'gaming' },
      { text: 'Choisir les films projetés et animer les quiz culturels', pole: 'anime' },
    ],
  },
  {
    id: 5,
    question: 'Ton cri de guerre avant un événement inter-écoles ?',
    options: [
      { text: '« Plus Ultra ! Mon costume est prêt à briller sur scène ! »', pole: 'cosplay' },
      { text: '« GG EZ, préparez le trophée pour ESGIS Cotonou ! »', pole: 'gaming' },
      { text: '« Dattebayo ! Personne ne me bat sur les openings ! »', pole: 'anime' },
    ],
  },
];

export const QUIZ_PROFILES = {
  cosplay: {
    title: 'Artisan Shinobi & Créateur de Légende',
    poleName: 'Cosplay & Création',
    badge: 'CRÉATEUR D’ÉLITE',
    description:
      'Tu as l’œil du détail et l’âme d’un artiste ! Que ce soit en craft, en dessin ou sur scène, tu donnes vie aux personnages sur le campus.',
  },
  gaming: {
    title: 'Stratège E-Sport & Roi de l’Arène',
    poleName: 'Gaming & Tournois E-Sport',
    badge: 'CHALLENGER S-RANK',
    description:
      'Réflexes affûtés et esprit de compétition : ta place est au cœur des tournois ESGIS pour défendre les couleurs du club !',
  },
  anime: {
    title: 'Encyclopédie Manga & Maître des Projections',
    poleName: 'Culture Manga / Anime & Projections',
    badge: 'SENSEI OTAKU',
    description:
      'Aucun plot twist ne t’échappe ! Tu es le pilier culturel qui anime les débats, les projections et les blind-tests du club.',
  },
};