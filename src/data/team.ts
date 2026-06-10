export interface TeamMember {
  id: string
  name: string
  role: string
  experience: string
  speciality: string
  initials: string
}

export const team: TeamMember[] = [
  {
    id: '1',
    name: 'Alessandro Sica',
    role: 'Directeur & Fondateur',
    experience: '25 ans',
    speciality: 'Mécanique générale & Management',
    initials: 'AS',
  },
  {
    id: '2',
    name: 'Marco Ferrari',
    role: 'Chef mécanicien',
    experience: '18 ans',
    speciality: 'Diagnostic électronique',
    initials: 'MF',
  },
  {
    id: '3',
    name: 'Luca Bernasconi',
    role: 'Mécanicien senior',
    experience: '12 ans',
    speciality: 'Moteurs & Transmission',
    initials: 'LB',
  },
  {
    id: '4',
    name: 'Damien Rochat',
    role: 'Spécialiste carrosserie',
    experience: '15 ans',
    speciality: 'Carrosserie & Peinture',
    initials: 'DR',
  },
]
