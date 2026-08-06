import { MessageCircle } from 'lucide-react'
import { whatsAppUrl } from '../../lib/whatsapp'

/**
 * Botón flotante de WhatsApp (DESIGN_SPEC §8): canal primario de agendamiento,
 * presente en toda la landing, con mensaje prellenado de atribución.
 */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agenda tu cita por WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-card-hover transition-transform hover:scale-105"
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>
  )
}
