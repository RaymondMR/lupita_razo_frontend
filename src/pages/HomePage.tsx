import { Hero } from '../components/sections/Hero'
import { TrustBar } from '../components/sections/TrustBar'
import { WhatsAppFloat } from '../components/layout/WhatsAppFloat'

/**
 * Landing single-page (DESIGN_SPEC §9). Fase 4.1: Hero + TrustBar.
 * Fase 4.2 agrega las secciones #sintomas → #contacto en el orden de la spec.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <WhatsAppFloat />
    </>
  )
}
