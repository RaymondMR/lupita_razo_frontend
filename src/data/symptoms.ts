/**
 * Navegación por síntoma en primera persona (brief §3.3 — patrón AAE/Sakar).
 * Cada síntoma lleva al servicio correcto o a WhatsApp con mensaje prellenado.
 */
export interface Symptom {
  /** En primera persona: cómo lo dice el paciente. */
  label: string
  /** id del servicio destino en data/services.ts */
  serviceId: string
  whatsappMessage: string
}

const ATTR = 'Hola, vengo de la página web de Odontología Lupita & Pepe.'

export const symptoms: Symptom[] = [
  {
    label: 'Me duele al morder',
    serviceId: 'endodoncia',
    whatsappMessage: `${ATTR} Me duele un diente al morder y quiero una valoración.`,
  },
  {
    label: 'Tengo sensibilidad al frío o al calor',
    serviceId: 'diagnostico',
    whatsappMessage: `${ATTR} Tengo sensibilidad al frío/calor y quiero una valoración.`,
  },
  {
    label: 'Me dijeron que hay que extraer mi diente',
    serviceId: 'endodoncia',
    whatsappMessage: `${ATTR} Me dijeron que hay que extraer mi diente y busco una segunda opinión.`,
  },
  {
    label: 'Me late la muela por las noches',
    serviceId: 'urgencias',
    whatsappMessage: `${ATTR} Me late la muela por las noches. Necesito atención pronto.`,
  },
  {
    label: 'Se me rompió un diente',
    serviceId: 'resinas',
    whatsappMessage: `${ATTR} Se me rompió un diente y quiero que lo revisen.`,
  },
  {
    label: 'Quiero mejorar mi sonrisa',
    serviceId: 'estetica',
    whatsappMessage: `${ATTR} Me interesa la estética dental (blanqueamiento, carillas o diseño de sonrisa).`,
  },
]
