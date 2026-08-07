/**
 * Fotos provisionales de banco libre (brief §3).
 * TODO: reemplazar por fotos reales del consultorio cuando el cliente las
 * entregue — basta sustituir los archivos en `src/assets/img/` conservando
 * los nombres de exportación; nada más cambia.
 *
 * Créditos (Unsplash License / Pexels License — uso comercial libre):
 * - heroClinica:           Atikah Akhtar       — unsplash.com/photos/XJptUS8nbhs
 * - endodonciaTratamiento: Victor Soto         — pexels.com/photo/16430838
 * - tecnologiaRadiografia: cottonbro studio    — pexels.com/photo/6501862
 * - serviciosEndodoncia:   Karolina Grabowska  — pexels.com/photo/6627706
 */
import heroClinica from './img/hero-clinica.webp'
import endodonciaTratamiento from './img/endodoncia-tratamiento.webp'
import tecnologiaRadiografia from './img/tecnologia-radiografia.webp'
import serviciosEndodoncia from './img/servicios-endodoncia.webp'

export const photos = {
  /** Interior de consultorio cálido (fondo del hero). */
  heroClinica,
  /** Endodoncista tratando a una paciente en el sillón dental (vertical). */
  endodonciaTratamiento,
  /** Radiografía panorámica en monitor. */
  tecnologiaRadiografia,
  /** Limas endodóncicas e instrumental para tratamiento de conducto (tile de servicios). */
  serviciosEndodoncia,
} as const
