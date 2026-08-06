import { Contact } from '../components/sections/Contact'
import { Endodontics } from '../components/sections/Endodontics'
import { Faq } from '../components/sections/Faq'
import { Hero } from '../components/sections/Hero'
import { Payment } from '../components/sections/Payment'
import { Services } from '../components/sections/Services'
import { Symptoms } from '../components/sections/Symptoms'
import { Team } from '../components/sections/Team'
import { Technology } from '../components/sections/Technology'
import { Testimonials } from '../components/sections/Testimonials'
import { TrustBar } from '../components/sections/TrustBar'
import { WhatsAppFloat } from '../components/layout/WhatsAppFloat'

/**
 * Landing single-page (DESIGN_SPEC §9) — orden del brief §3.
 * El formulario de contacto (§9.12) llega en la Fase 4.3 dentro de Contact.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Symptoms />
      <Services />
      <Endodontics />
      <Technology />
      <Team />
      <Testimonials />
      <Payment />
      <Faq />
      <Contact />
      <WhatsAppFloat />
    </>
  )
}
