export interface GalleryItem {
  id: string
  title: string
  category: string
  description?: string
  cols?: number
  rows?: number
}

export const galleryCategories = ['Tous', 'Atelier', 'Mécanique', 'Carrosserie', 'Pneus', 'Diagnostic']

export const galleryItems: GalleryItem[] = [
  { id: '1', title: 'Atelier principal', category: 'Atelier', description: 'Notre espace de travail moderne', cols: 2, rows: 2 },
  { id: '2', title: 'Pont élévateur', category: 'Atelier', description: 'Équipement de levage dernière génération', cols: 1, rows: 1 },
  { id: '3', title: 'Diagnostic avancé', category: 'Diagnostic', description: 'Analyse électronique complète', cols: 1, rows: 1 },
  { id: '4', title: 'Travaux moteur', category: 'Mécanique', description: 'Réfection complète de moteur', cols: 1, rows: 2 },
  { id: '5', title: 'Montage pneus', category: 'Pneus', description: 'Service pneus professionnel', cols: 1, rows: 1 },
  { id: '6', title: 'Peinture carrosserie', category: 'Carrosserie', description: 'Cabine de peinture professionnelle', cols: 2, rows: 1 },
  { id: '7', title: 'Freinage précis', category: 'Mécanique', description: 'Remplacement disques et plaquettes', cols: 1, rows: 1 },
  { id: '8', title: 'Zone d\'accueil', category: 'Atelier', description: 'Accueil client confortable', cols: 1, rows: 1 },
  { id: '9', title: 'Équilibrage roues', category: 'Pneus', description: 'Précision millimétrique garantie', cols: 1, rows: 1 },
]
