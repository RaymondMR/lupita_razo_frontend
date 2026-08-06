import { useEffect } from 'react'
import { site } from '../data/site'

const DEFAULT_TITLE = `${site.name} — Endodoncia y Odontología Integral en Morelia`
const DEFAULT_DESC = `${site.description} Agenda tu valoración por WhatsApp: ${site.phoneDisplay}.`

/** Título y meta description por página (SPA: se actualizan al montar). */
export function useDocumentMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ?? DEFAULT_TITLE
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description ?? DEFAULT_DESC)
  }, [title, description])
}
