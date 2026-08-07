import { site } from '../../data/site'
import { cn } from '../../lib/utils'
import { useCountUp } from '../../lib/useCountUp'

/**
 * Barra de confianza (DESIGN_SPEC §9.2): solo claims medibles confirmados.
 * La certificación solo aparece cuando `site.certification` tiene el número
 * REAL (hoy es null — el anterior era provisional). La cifra de años cuenta
 * al entrar en viewport (respeta prefers-reduced-motion).
 */
export function TrustBar() {
  const { observe, value } = useCountUp(site.experienceYears)
  const cert = site.certification

  return (
    <section aria-label="Datos de confianza" className="bg-bg-subtle">
      <div
        className={cn(
          'mx-auto grid max-w-content gap-8 px-4 py-10 text-center md:px-6',
          cert ? 'md:grid-cols-2' : 'md:grid-cols-1',
        )}
      >
        <div>
          <p className="mx-auto font-display text-h1 font-bold text-brand">
            <span ref={observe}>{value}</span> años
          </p>
          <p className="mx-auto mt-1 text-body text-text-body">de experiencia comprobada</p>
        </div>
        {cert && (
          <div>
            <p className="mx-auto font-display text-h1 font-bold text-brand">
              No. {cert.number}
            </p>
            <p className="mx-auto mt-1 text-body text-text-body">
              Certificación del {cert.issuer}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
