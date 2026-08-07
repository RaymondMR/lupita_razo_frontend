/**
 * Equipo del consultorio (brief §3.7).
 * TODO: nombres completos, rol exacto de cada doctor y frase personal (brief §8.1);
 * los roles actuales son provisionales (Lupita = endodoncia, por la certificación).
 * TODO: fotos reales del equipo — mientras, avatar con iniciales (brief §3).
 */
export interface TeamMember {
  id: string
  displayName: string
  role: string
  /** TODO: cédula REAL pendiente (los números previos eran provisionales). */
  cedula: string | null
  /** Muestra el mini-sello de certificación CME. */
  certified: boolean
  quote: string
}

export const team: TeamMember[] = [
  {
    id: 'lupita',
    displayName: 'Dra. Lupita Razo',
    role: 'Endodoncia',
    cedula: null,
    certified: true,
    quote: '',
  },
  {
    id: 'pepe',
    displayName: 'Dr. Pepe',
    role: 'Odontología Integral',
    cedula: null,
    certified: false,
    quote: '',
  },
]
