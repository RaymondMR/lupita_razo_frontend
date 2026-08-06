/**
 * FAQ real del consultorio (brief §3.10). Sin claims absolutos (COFEPRIS);
 * la respuesta de costos usa la política confirmada de primera valoración.
 */
export interface FaqItem {
  question: string
  answer: string
}

export const faq: FaqItem[] = [
  {
    question: '¿Duele un tratamiento de conducto?',
    answer:
      'Con anestesia local y las técnicas actuales, la gran mayoría de nuestros pacientes lo describe como un procedimiento cómodo, parecido a que le pongan una resina. Te explicamos cada paso antes de hacerlo y nos detenemos si sientes algo.',
  },
  {
    question: '¿Cuánto cuesta el tratamiento?',
    answer:
      'En tu primera valoración recibes tu diagnóstico y tu plan de tratamiento con costos claros, sin compromiso. Cada caso es distinto: el costo depende del diente y de la complejidad del tratamiento.',
  },
  {
    question: '¿Cuántas citas necesito?',
    answer:
      'Muchas endodoncias se resuelven en una o dos citas, según el estado del diente. En tu valoración te decimos con exactitud cuántas necesitas y en qué tiempos.',
  },
  {
    question: '¿Y si mejor me extraen el diente?',
    answer:
      'Casi siempre vale la pena conservar tu pieza natural: ninguna prótesis funciona igual que tu propio diente. En la valoración revisamos tu caso con radiografías y te damos opciones honestas, incluida la extracción si es lo mejor para ti.',
  },
  {
    // TODO: confirmar con el cliente si trabaja con aseguradoras y cuáles (brief §8)
    question: '¿Aceptan mi seguro dental?',
    answer:
      'Escríbenos por WhatsApp con el nombre de tu aseguradora y te confirmamos cómo podemos trabajar tu caso. En cualquier situación, los costos y las formas de pago se aclaran en la primera entrevista, sin compromiso.',
  },
]
