import type { MouseEvent, ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { scrollToId } from '../../lib/scroll'

interface AnchorLinkProps {
  /** id de la sección destino en la landing (sin '#'). */
  id: string
  className?: string
  children: ReactNode
  /** Callback al navegar (p. ej. cerrar el menú móvil). */
  onNavigate?: () => void
}

/**
 * Enlace a una ancla de la landing. Funciona desde cualquier ruta:
 * si estamos fuera de '/', navega a home y el ScrollManager de App
 * hace el scroll tras el montaje.
 */
export function AnchorLink({ id, className, children, onNavigate }: AnchorLinkProps) {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault()
    onNavigate?.()
    if (pathname === '/') {
      scrollToId(id)
      window.history.replaceState(null, '', `#${id}`)
    } else {
      navigate('/', { state: { scrollTo: id } })
    }
  }

  return (
    <a href={`/#${id}`} className={className} onClick={handleClick}>
      {children}
    </a>
  )
}
