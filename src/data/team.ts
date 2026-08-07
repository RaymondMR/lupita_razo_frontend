/**
 * Equipo del consultorio (brief §3.7): nombres, roles y fotos reales
 * (actualizado 2026-08-07).
 * TODO: cédulas REALES pendientes; frase personal (brief §8.1) pendiente.
 */
export interface TeamMember {
  id: string
  displayName: string
  role: string
  /** Foto de la card (archivo en public/). */
  photo: string
  /** TODO: cédula REAL pendiente (los números previos eran provisionales). */
  cedula: string | null
  /** Muestra el mini-sello de certificación CME. */
  certified: boolean
  quote: string
}

export const team: TeamMember[] = [
  {
    id: 'maria',
    displayName: 'Dra. María Razo',
    role: 'Endodoncista',
    photo: '/dra_maria_razo.jpg',
    cedula: null,
    certified: true,
    quote: '',
  },
  {
    id: 'gerardo',
    displayName: 'Dr. Gerardo Servín',
    role: 'Ortodoncista',
    photo: '/dr_gerardo_servin.jpg',
    cedula: null,
    certified: false,
    quote: '',
  },
]
