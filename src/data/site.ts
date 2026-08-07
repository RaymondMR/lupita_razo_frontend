/**
 * Datos del consultorio — fuente única de verdad para contacto y claims.
 * Solo claims confirmados por el cliente (brief §3); los PENDIENTES llevan TODO.
 */
export const site = {
  name: 'Odontología Lupita & Pepe',
  shortName: 'L&P',
  tagline: 'Endodoncia · Odontología Integral',
  description:
    'Consultorio dental en Uruapan con especialidad certificada en endodoncia y odontología integral.',
  phoneDisplay: '+52 443 402 4856',
  phoneHref: 'tel:+524434024856',
  whatsappNumber: '524434024856',
  // TODO: domicilio exacto pendiente — el consultorio está en Uruapan, Mich.
  // (la dirección previa "Combate de Acatlán No. 29, Col. Leandro Valle,
  // Morelia" era incorrecta; corregido 2026-08-06 por el usuario)
  address: 'Uruapan, Michoacán, México',
  postalCode: null as string | null, // TODO: C.P. al tener el domicilio exacto
  mapsUrl: null as string | null, // TODO: link de Google Maps al tener el domicilio exacto
  // TODO: horarios de atención (brief §8.2)
  hours: null as string | null,
  // TODO: email de contacto, si se decide tenerlo (brief §8.3)
  email: null as string | null,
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
