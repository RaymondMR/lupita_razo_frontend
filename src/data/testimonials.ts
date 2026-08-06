/**
 * TODO: sustituir por reseñas reales de Google (brief §8.5 — PENDIENTE perfil).
 * Mientras tanto: textos de EJEMPLO marcados como provisionales y avatares de
 * iniciales (brief §3: nunca fotos de personas falsas).
 */
export interface Testimonial {
  initials: string
  name: string
  quote: string
  /** true = texto de ejemplo a la espera de reseñas reales. */
  provisional: boolean
}

export const testimonials: Testimonial[] = [
  {
    initials: 'MG',
    name: 'Mariana G.',
    quote:
      'Tenía pavor al tratamiento de conducto y al final no sentí nada. Me explicaron cada paso con mucha calma.',
    provisional: true,
  },
  {
    initials: 'JR',
    name: 'José R.',
    quote:
      'Me salvaron una muela que en otro lado querían extraer. Se nota la experiencia del especialista.',
    provisional: true,
  },
  {
    initials: 'AL',
    name: 'Ana L.',
    quote:
      'Limpieza impecable y costos claros desde la primera visita. Por fin un dentista de confianza en la colonia.',
    provisional: true,
  },
]
