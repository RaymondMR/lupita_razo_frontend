import { site } from '../../data/site'
import { whatsAppUrl } from '../../lib/whatsapp'
import { photos } from '../../assets/images'
import { buttonClasses } from '../ui/button'
import { AnchorLink } from '../ui/AnchorLink'

/**
 * Hero (DESIGN_SPEC §9.1): propuesta anti-miedo sobre fotografía cálida del
 * consultorio, con velo del color de página para conservar el contraste AA.
 * La imagen es el LCP: carga eager con fetchpriority="high" (nunca lazy).
 */
export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative scroll-mt-20 overflow-hidden"
    >
      <img
        src={photos.heroClinica}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-bg-page via-bg-page/85 to-bg-page/55"
      />
      <div className="relative mx-auto max-w-content px-4 py-20 md:px-6 md:py-28">
        <div className="max-w-2xl">
          <p className="text-caption font-medium uppercase tracking-widest text-brand">
            {site.tagline} — Morelia, Mich.
          </p>
          <h1
            id="hero-title"
            className="mt-3 font-display text-display font-bold text-text-primary"
          >
            Endodoncia sin dolor.{' '}
            <span className="font-editorial italic text-brand">
              Salva tu diente natural.
            </span>
          </h1>
          <p className="mt-4 max-w-prose text-lead text-text-body">
            Especialistas certificados en tratamiento de conducto y odontología
            integral. En tu primera valoración recibes diagnóstico y plan de
            tratamiento con costos claros, sin compromiso.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <AnchorLink id="contacto" className={buttonClasses('primary')}>
              Agenda tu valoración
            </AnchorLink>
            <a
              href={whatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses('secondary', 'bg-bg-card/70')}
            >
              Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
