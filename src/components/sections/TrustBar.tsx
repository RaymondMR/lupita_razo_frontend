import { site } from '../../data/site'
import { useCountUp } from '../../lib/useCountUp'

/**
 * Barra de confianza (DESIGN_SPEC §9.2): solo claims medibles confirmados
 * por el cliente (brief §3.2). La cifra de años cuenta al entrar en viewport
 * (movimiento con propósito; respeta prefers-reduced-motion).
 */
export function TrustBar() {
  const { observe, value } = useCountUp(site.experienceYears)

  return (
    <section aria-label="Datos de confianza" className="bg-bg-subtle">
      <div className="mx-auto grid max-w-content gap-8 px-4 py-10 text-center md:grid-cols-2 md:px-6">
        <div>
          <p className="font-display text-h1 font-bold text-brand">
            <span ref={observe}>{value}</span> años
          </p>
          <p className="mt-1 text-body text-text-body">de experiencia comprobada</p>
        </div>
        <div>
          <p className="font-display text-h1 font-bold text-brand">
            No. {site.certification.number}
          </p>
          <p className="mt-1 text-body text-text-body">
            Certificación del {site.certification.issuer}
          </p>
        </div>
      </div>
    </section>
  )
}
