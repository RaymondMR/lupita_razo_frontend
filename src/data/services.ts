import type { LucideIcon } from 'lucide-react'
import {
  Braces,
  HeartPulse,
  Layers,
  ScanLine,
  Siren,
  Smile,
  Sparkles,
  Syringe,
} from 'lucide-react'

export interface Service {
  id: string
  name: string
  /** Frase de beneficio (lenguaje paciente), no de procedimiento (brief §3.4). */
  benefit: string
  icon: LucideIcon
}

export const services: Service[] = [
  {
    id: 'endodoncia',
    name: 'Endodoncia',
    benefit:
      'Salva tu diente natural y despídete del dolor, con precisión de especialista certificado.',
    icon: HeartPulse,
  },
  {
    id: 'ortodoncia',
    name: 'Ortodoncia',
    benefit:
      'Alinea tu sonrisa con brackets, paso a paso y con seguimiento cercano.',
    icon: Braces,
  },
  {
    id: 'limpieza',
    name: 'Limpieza y prevención',
    benefit:
      'Una sonrisa sana empieza por prevenir: limpieza profesional y revisión completa.',
    icon: Sparkles,
  },
  {
    id: 'diagnostico',
    name: 'Diagnóstico y radiografías',
    benefit:
      'Sabrás exactamente qué tiene tu diente y qué opciones tienes, desde la primera visita.',
    icon: ScanLine,
  },
  {
    id: 'extracciones',
    name: 'Extracciones',
    benefit:
      'Cuando un diente ya no se puede salvar, se retira con cuidado y sin sufrimiento.',
    icon: Syringe,
  },
  {
    id: 'estetica',
    name: 'Estética dental',
    benefit:
      'Blanqueamiento, carillas y diseño de sonrisa para que sonrías con confianza.',
    icon: Smile,
  },
  {
    id: 'resinas',
    name: 'Resinas y restauraciones',
    benefit:
      'Repara caries y fracturas con resultados que se ven y se sienten naturales.',
    icon: Layers,
  },
  {
    id: 'urgencias',
    name: 'Urgencias dentales',
    benefit: 'Si el dolor no puede esperar, te atendemos con prioridad. Escríbenos ya.',
    icon: Siren,
  },
]
