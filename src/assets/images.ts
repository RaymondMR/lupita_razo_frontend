/**
 * Fotos provisionales de banco libre (brief §3).
 * TODO: reemplazar por fotos reales del consultorio cuando el cliente las
 * entregue — basta sustituir los archivos en `src/assets/img/` conservando
 * los nombres de exportación; nada más cambia.
 *
 * Créditos (Unsplash License / Pexels License — uso comercial libre):
 * - heroClinica:          Atikah Akhtar       — unsplash.com/photos/XJptUS8nbhs
 * - endodonciaMicroscopio: MM Dental          — pexels.com/photo/8176834
 * - tecnologiaRadiografia: cottonbro studio   — pexels.com/photo/6501862
 * - contactoConsulta:     SHVETS production   — pexels.com/photo/8413334
 * - serviciosEndodoncia:  MM Dental           — pexels.com/photo/8176835
 */
import heroClinica from './img/hero-clinica.webp'
import endodonciaMicroscopio from './img/endodoncia-microscopio.webp'
import tecnologiaRadiografia from './img/tecnologia-radiografia.webp'
import contactoConsulta from './img/contacto-consulta.webp'
import serviciosEndodoncia from './img/servicios-endodoncia.webp'

export const photos = {
  /** Interior de consultorio cálido (fondo del hero). */
  heroClinica,
  /** Endodoncista trabajando con microscopio (vertical). */
  endodonciaMicroscopio,
  /** Radiografía panorámica en monitor. */
  tecnologiaRadiografia,
  /** Dentista revisando a un paciente en el sillón dental. */
  contactoConsulta,
  /** Endodoncista preparando el microscopio quirúrgico (tile de servicios). */
  serviciosEndodoncia,
} as const
