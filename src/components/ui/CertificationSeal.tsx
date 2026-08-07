import { useId } from 'react'
import { site } from '../../data/site'
import { cn } from '../../lib/utils'

const SIZES = {
  sm: 'w-16',
  md: 'w-28',
  lg: 'w-40',
} as const

interface CertificationSealProps {
  size?: keyof typeof SIZES
  className?: string
}

/**
 * Firma visual del sitio (DESIGN_SPEC §7.4): sello circular estilo cédula
 * profesional con la certificación del Consejo Mexicano de Endodoncia.
 * Color: `currentColor` — se tiñe con la clase de texto del contenedor.
 */
export function CertificationSeal({ size = 'md', className }: CertificationSealProps) {
  const uid = useId()
  const topId = `${uid}-top`
  const bottomId = `${uid}-bottom`
  // Sin número de certificación REAL no se muestra (provisional retirada
  // 2026-08-06). Al llegar el dato real, alimentar site.certification y
  // volver a montar el componente (footer o sección de Endodoncia).
  const cert = site.certification
  if (!cert) return null
  const label = `Certificación del ${cert.issuer} No. ${cert.number}`

  return (
    <svg
      viewBox="0 0 160 160"
      role="img"
      aria-label={label}
      className={cn(SIZES[size], 'h-auto', className)}
    >
      {/* Anillos */}
      <circle cx="80" cy="80" r="74" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="80" cy="80" r="52" fill="none" stroke="currentColor" strokeWidth="1.5" />
      {/* Texto en arco superior (izquierda→derecha por arriba) */}
      <defs>
        <path id={topId} d="M 14 80 A 66 66 0 0 1 146 80" fill="none" />
        <path id={bottomId} d="M 146 80 A 66 66 0 0 0 14 80" fill="none" />
      </defs>
      <text fontSize="10.5" fontWeight="600" letterSpacing="1.8" fill="currentColor">
        <textPath href={`#${topId}`} startOffset="50%" textAnchor="middle">
          {cert.issuer.toUpperCase()}
        </textPath>
      </text>
      <text fontSize="11" fontWeight="600" letterSpacing="1.5" fill="currentColor">
        <textPath href={`#${bottomId}`} startOffset="50%" textAnchor="middle">
          {`CERT. No. ${cert.number}`}
        </textPath>
      </text>
      {/* Monograma central */}
      <circle cx="80" cy="80" r="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text
        x="80"
        y="89"
        textAnchor="middle"
        fontSize="22"
        fontWeight="700"
        fill="currentColor"
        fontFamily="inherit"
      >
        {site.shortName}
      </text>
    </svg>
  )
}
