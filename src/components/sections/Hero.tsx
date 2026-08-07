import { useLayoutEffect, useRef, useState } from 'react'
import { site } from '../../data/site'
import { whatsAppUrl } from '../../lib/whatsapp'
import { photos } from '../../assets/images'
import { buttonClasses } from '../ui/button'
import { AnchorLink } from '../ui/AnchorLink'

/**
 * Video de fondo provisional (Pexels License — uso libre).
 * Crédito: Pavel Danilyuk — pexels.com/video/video-of-a-dental-clinic-6763242/
 * TODO: sustituir por video real del consultorio cuando el cliente lo entregue
 * (mismo nombre de archivo; cero cambios de código).
 */
const HERO_VIDEO = '/videos/hero-clinica.mp4'

/**
 * Hero (DESIGN_SPEC §9.1): propuesta anti-miedo sobre fotografía cálida del
 * consultorio (con video de fondo si el usuario permite motion), con velo
 * del color de página para conservar el contraste AA.
 * La imagen es el LCP: carga eager con fetchpriority="high" (nunca lazy).
 * Con prefers-reduced-motion solo se usa la imagen estática.
 */
export function Hero() {
  const [videoEnabled] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const textRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)

  // En desktop el logo es un cuadrado cuyo lado es la altura del bloque de
  // textos (tagline → lead). CSS no puede derivar un ancho de una altura
  // definida por contenido, así que el lado se sincroniza por JS.
  // El breakpoint debe coincidir con `lg` de Tailwind (1024px).
  useLayoutEffect(() => {
    const text = textRef.current
    const logo = logoRef.current
    if (!text || !logo) return
    const desktop = window.matchMedia('(min-width: 1024px)')
    const sync = () => {
      logo.style.width = desktop.matches ? `${text.offsetHeight}px` : ''
    }
    sync()
    const observer = new ResizeObserver(sync)
    observer.observe(text)
    desktop.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      desktop.removeEventListener('change', sync)
    }
  }, [])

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
      {videoEnabled && (
        <video
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={photos.heroClinica}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-bg-page/80 via-bg-page/50 to-bg-page/25"
      />
      <div className="relative mx-auto max-w-content px-4 py-20 md:px-6 md:py-28">
        <div className="max-w-2xl lg:max-w-4xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
            <div
              ref={logoRef}
              className="relative aspect-square w-full max-w-24 shrink-0 sm:max-w-28 lg:w-auto lg:max-w-none"
            >
              <img
                src="/Logo.jpg"
                alt={site.name}
                width={1024}
                height={1024}
                className="absolute inset-0 h-full w-full border-2 border-white/50 object-cover shadow-lg"
              />
            </div>
            <div ref={textRef}>
              <p className="text-caption font-medium uppercase tracking-widest text-brand">
                {site.tagline} — Uruapan, Mich.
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
                Especialistas certificados en tratamiento de conducto y
                odontología integral. En tu primera valoración recibes
                diagnóstico y plan de tratamiento con costos claros, sin
                compromiso.
              </p>
            </div>
          </div>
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
