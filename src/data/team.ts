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
  cedula: string
  /** Muestra el mini-sello de certificación CME. */
  certified: boolean
  quote: string
}

export const team: TeamMember[] = [
  {
    id: 'lupita',
    displayName: 'Dra. Lupita Razo',
    role: 'Endodoncia',
    cedula: '1829759',
    certified: true,
    quote: '',
  },
  {
    id: 'pepe',
    displayName: 'Dr. Pepe',
    role: 'Odontología Integral',
    cedula: '1829765',
    certified: false,
    quote: '',
  },
]
