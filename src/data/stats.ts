export interface Stat {
  id: string
  value: number
  suffix: string
  label: string
  description: string
}

export const stats: Stat[] = [
  {
    id: '1',
    value: 38,
    suffix: '+',
    label: 'Années d\'expérience',
    description: 'Au service des automobilistes vaudois',
  },
  {
    id: '2',
    value: 5000,
    suffix: '+',
    label: 'Véhicules entretenus',
    description: 'Toutes marques et modèles confondus',
  },
  {
    id: '3',
    value: 98,
    suffix: '%',
    label: 'Clients satisfaits',
    description: 'Notre priorité absolue',
  },
  {
    id: '4',
    value: 15,
    suffix: '+',
    label: 'Experts certifiés',
    description: 'Mécaniciens qualifiés et passionnés',
  },
]
