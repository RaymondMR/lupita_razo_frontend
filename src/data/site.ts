/**
 * Datos del consultorio — fuente única de verdad para contacto y claims.
 * Solo claims confirmados por el cliente (brief §3); los PENDIENTES llevan TODO.
 */
export const site = {
  name: 'SR-Odontología General',
  shortName: 'L&P',
  tagline: 'Endodoncia · Ortodoncia . Odontología Integral',
  description:
    'Consultorio dental en Uruapan con especialidades certificadas en endodoncia, ortodoncia y odontología integral.',
  phoneDisplay: '+52 443 402 4856',
  phoneHref: 'tel:+524434024856',
  whatsappNumber: '524434024856',
  // Domicilio real confirmado por el cliente (2026-08-07)
  address: 'Perú 1357, Los Ángeles, consultorio 7, Uruapan, Michoacán, México',
  postalCode: '60160' as string | null,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Per%C3%BA%201357%2C%20Los%20%C3%81ngeles%2C%20Uruapan%2C%20Michoac%C3%A1n%2C%2060160' as string | null,
  // Embed keyless del mapa (recuadro en la sección de contacto)
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Per%C3%BA%201357%2C%20Los%20%C3%81ngeles%2C%20Uruapan%2C%20Michoac%C3%A1n%2C%2060160&hl=es&z=17&output=embed' as string | null,
  // TODO: horarios de atención (brief §8.2)
  hours: null as string | null,
  // TODO: email de contacto, si se decide tenerlo (brief §8.3)
  email: null as string | null,
  // Redes sociales reales confirmadas por el cliente (2026-08-07)
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100092022921210',
    instagram: 'https://www.instagram.com/sr.odontologiageneral',
  },
  experienceYears: 5,
  // TODO: certificación REAL pendiente — el No. 5514689 era inventado;
  // retirada del sitio 2026-08-06. No publicar certificación (ni número ni
  // mención) hasta recibir el dato real (COFEPRIS).
  certification: null as { issuer: string; number: string } | null,
  // TODO: cédulas profesionales REALES pendientes — los números anteriores
  // (1829759 / 1829765) eran provisionales inventados; corregido 2026-08-06.
  // No publicar cédulas hasta recibir las reales (COFEPRIS).
  cedulas: [] as string[],
  legalNotice: 'La información de este sitio no sustituye una consulta médica.',
} as const
