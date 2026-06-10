export interface Testimonial {
  id: string
  name: string
  role: string
  content: string
  rating: number
  date: string
  vehicule?: string
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Marie-Claire Dubois',
    role: 'Cliente fidèle depuis 8 ans',
    content: 'Service exceptionnel ! L\'équipe de Garage Sica m\'a accueillie chaleureusement et a réparé ma voiture dans les délais promis. Prix transparents et travail de qualité. Je recommande vivement à tous.',
    rating: 5,
    date: '2024-10-15',
    vehicule: 'Volkswagen Golf',
  },
  {
    id: '2',
    name: 'Jean-François Martin',
    role: 'Client',
    content: 'Diagnostic très professionnel de mon véhicule. Ils ont trouvé le problème que d\'autres garages n\'avaient pas réussi à identifier. Équipe compétente et transparente sur les prix. Parfait !',
    rating: 5,
    date: '2024-09-22',
    vehicule: 'BMW Série 3',
  },
  {
    id: '3',
    name: 'Sophie Wenger',
    role: 'Cliente',
    content: 'Excellent service pour le changement de mes pneus d\'hiver. Rapide, efficace et à un prix très raisonnable pour la région. L\'équipe est sympathique et professionnelle. À recommander !',
    rating: 5,
    date: '2024-11-08',
    vehicule: 'Toyota RAV4',
  },
  {
    id: '4',
    name: 'Pierre-André Rochat',
    role: 'Client fidèle',
    content: 'J\'amène tous mes véhicules chez Garage Sica depuis plus de 10 ans. Toujours un service irréprochable, des conseils honnêtes et des prix compétitifs. Une adresse de confiance à Vevey.',
    rating: 5,
    date: '2024-08-30',
    vehicule: 'Audi A4',
  },
  {
    id: '5',
    name: 'Isabelle Corthay',
    role: 'Cliente',
    content: 'Prise en charge rapide suite à une panne imprévue. Diagnostic précis et réparation effectuée le jour même. Très reconnaissante pour le professionnalisme de toute l\'équipe. Merci !',
    rating: 5,
    date: '2024-10-02',
    vehicule: 'Peugeot 308',
  },
  {
    id: '6',
    name: 'Thomas Burri',
    role: 'Client',
    content: 'Service de carrosserie remarquable après un accident. La réparation est parfaite, on ne voit absolument rien. Prix conforme au devis initial. Je suis pleinement satisfait du résultat.',
    rating: 5,
    date: '2024-07-18',
    vehicule: 'Mercedes GLC',
  },
]
