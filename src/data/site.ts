/**
 * Datos del consultorio — fuente única de verdad para contacto y claims.
 * Solo claims confirmados por el cliente (brief §3); los PENDIENTES llevan TODO.
 */
export const site = {
  name: 'Odontología Lupita & Pepe',
  shortName: 'L&P',
  tagline: 'Endodoncia · Odontología Integral',
  description:
    'Consultorio dental en Morelia con especialidad certificada en endodoncia y odontología integral.',
  phoneDisplay: '+52 443 402 4856',
  phoneHref: 'tel:+524434024856',
  whatsappNumber: '524434024856',
  address: 'Combate de Acatlán No. 29, Col. Leandro Valle, Morelia, Michoacán, México',
  // TODO: confirmar C.P. con el cliente (brief §8.2) — 58147 proviene del mismo domicilio en otro proyecto
  postalCode: '58147',
  // TODO: sustituir por el link exacto de Google Maps del negocio (brief §8.2)
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(
      'Combate de Acatlán 29, Leandro Valle, 58147 Morelia, Michoacán, México',
    ),
  // TODO: horarios de atención (brief §8.2)
  hours: null as string | null,
  // TODO: email de contacto, si se decide tenerlo (brief §8.3)
  email: null as string | null,
  experienceYears: 5,
  certification: {
    issuer: 'Consejo Mexicano de Endodoncia',
    number: '5514689',
  },
  cedulas: ['1829759', '1829765'],
  legalNotice: 'La información de este sitio no sustituye una consulta médica.',
} as const
