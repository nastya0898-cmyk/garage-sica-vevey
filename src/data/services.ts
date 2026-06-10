export interface Service {
  id: string
  title: string
  description: string
  icon: string
  features: string[]
  slug: string
  color?: string
}

export const services: Service[] = [
  {
    id: '1',
    title: 'Diagnostic Électronique',
    description: 'Analyse complète de votre véhicule avec les dernières technologies. Identification précise des pannes et erreurs de votre système électronique.',
    icon: 'cpu',
    slug: 'diagnostic',
    features: [
      'Lecture des codes défauts OBD',
      'Analyse de tous les systèmes',
      'Rapport détaillé fourni',
      'Compatible toutes marques',
    ],
  },
  {
    id: '2',
    title: 'Entretien & Révision',
    description: 'Maintenance préventive complète pour prolonger la durée de vie de votre véhicule. Vidange, filtres, bougies et bien plus.',
    icon: 'settings',
    slug: 'maintenance',
    features: [
      'Vidange huile moteur',
      'Remplacement filtres',
      'Contrôle des 60 points',
      'Carnet d\'entretien tamponné',
    ],
  },
  {
    id: '3',
    title: 'Service Pneus',
    description: 'Montage, démontage, équilibrage et permutation de pneus. Service rapide avec les meilleures marques disponibles en stock.',
    icon: 'circle',
    slug: 'tires',
    features: [
      'Montage et équilibrage',
      'Permutation saisonnière',
      'Stockage de pneus',
      'Toutes marques en stock',
    ],
  },
  {
    id: '4',
    title: 'Réparation Mécanique',
    description: 'Réparation de tous types de pannes mécaniques. Freins, embrayage, distribution, suspension — notre équipe maîtrise tous les systèmes.',
    icon: 'wrench',
    slug: 'repair',
    features: [
      'Freins et disques',
      'Embrayage et boîte',
      'Courroie de distribution',
      'Suspension et direction',
    ],
  },
  {
    id: '5',
    title: 'Carrosserie & Peinture',
    description: 'Réparation des dommages esthétiques avec une finition impeccable. Débosselage, peinture et retouches pour redonner à votre véhicule son éclat.',
    icon: 'paintbrush',
    slug: 'bodywork',
    features: [
      'Débosselage sans peinture',
      'Peinture teinte d\'origine',
      'Réparation pare-chocs',
      'Traitement anticorrosion',
    ],
  },
  {
    id: '6',
    title: 'Contrôle Technique',
    description: 'Préparation et accompagnement pour votre passage au contrôle technique. Nous nous assurons que votre véhicule est en conformité.',
    icon: 'clipboard-check',
    slug: 'technical',
    features: [
      'Pré-contrôle complet',
      'Corrections des points',
      'Accompagnement au CT',
      'Garantie de réussite',
    ],
  },
]

export const serviceDetails = {
  diagnostic: {
    heroTitle: 'Diagnostic Électronique',
    heroSubtitle: 'Technologie de pointe pour identifier chaque défaut',
    content: `Notre service de diagnostic électronique utilise les équipements les plus modernes pour analyser en profondeur tous les systèmes de votre véhicule. Que ce soit le moteur, la transmission, les systèmes de sécurité ou l\'électronique embarquée, nous identifions rapidement et précisément toute anomalie.`,
  },
  maintenance: {
    heroTitle: 'Entretien & Révision',
    heroSubtitle: 'Maintenance préventive pour une longévité maximale',
    content: `Un entretien régulier est la clé pour maintenir votre véhicule en parfait état. Nos techniciens certifiés effectuent des révisions complètes selon les préconisations du constructeur, garantissant ainsi la fiabilité et la sécurité de votre véhicule.`,
  },
  tires: {
    heroTitle: 'Service Pneus',
    heroSubtitle: 'Sécurité et performance sur la route',
    content: `Le bon état de vos pneumatiques est essentiel pour votre sécurité. Notre service pneus vous propose un accompagnement complet : conseils sur le choix des pneus adaptés, montage professionnel, équilibrage précis et stockage sécurisé de vos pneus saisonniers.`,
  },
}
