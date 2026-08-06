import { site } from '../data/site'

/** Mensaje de atribución por defecto (brief §3: permite medir conversión). */
const DEFAULT_MESSAGE =
  'Hola, vengo de la página web de Odontología Lupita & Pepe, quiero agendar una cita'

/** Construye la URL wa.me con mensaje prellenado de atribución. */
export function whatsAppUrl(message: string = DEFAULT_MESSAGE): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}
