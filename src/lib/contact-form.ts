/**
 * Validación del formulario de contacto (DESIGN_SPEC §9.12).
 * Función pura extraída a lib/ para ser testeable (QG §8).
 */

export interface ContactFields {
  name: string
  phone: string
  email: string
  service: string
  message: string
  privacy: boolean
}

export type ContactErrors = Partial<Record<keyof ContactFields, string>>

export const EMPTY_CONTACT: ContactFields = {
  name: '',
  phone: '',
  email: '',
  service: '',
  message: '',
  privacy: false,
}

/** Acepta 10 dígitos MX, con o sin prefijo 52 / +52, espacios o guiones. */
export function isValidPhoneMx(phone: string): boolean {
  const digits = phone.replace(/\D/g, '').replace(/^52/, '')
  return /^\d{10}$/.test(digits)
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {}
  if (!fields.name.trim())
    errors.name = 'Escribe tu nombre para saber cómo dirigirnos a ti.'
  if (!isValidPhoneMx(fields.phone))
    errors.phone = 'Escribe tu teléfono a 10 dígitos (ej. 443 123 4567).'
  if (fields.email && !isValidEmail(fields.email))
    errors.email = 'Revisa tu correo: parece incompleto (ej. nombre@correo.com).'
  if (!fields.privacy)
    errors.privacy = 'Necesitamos tu consentimiento para responderte.'
  return errors
}
