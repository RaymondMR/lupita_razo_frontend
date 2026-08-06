import { describe, expect, it } from 'vitest'
import {
  EMPTY_CONTACT,
  isValidEmail,
  isValidPhoneMx,
  validateContact,
  type ContactFields,
} from './contact-form'

const valid: ContactFields = {
  ...EMPTY_CONTACT,
  name: 'Mariana G.',
  phone: '443 123 4567',
  privacy: true,
}

describe('isValidPhoneMx', () => {
  it('acepta 10 dígitos limpios', () => {
    expect(isValidPhoneMx('4431234567')).toBe(true)
  })
  it('acepta espacios y guiones', () => {
    expect(isValidPhoneMx('443 123 45 67')).toBe(true)
    expect(isValidPhoneMx('443-123-4567')).toBe(true)
  })
  it('acepta prefijo 52 y +52', () => {
    expect(isValidPhoneMx('524431234567')).toBe(true)
    expect(isValidPhoneMx('+52 443 123 4567')).toBe(true)
  })
  it('rechaza menos o más de 10 dígitos', () => {
    expect(isValidPhoneMx('443123456')).toBe(false)
    expect(isValidPhoneMx('44312345678')).toBe(false)
  })
  it('rechaza vacío y letras', () => {
    expect(isValidPhoneMx('')).toBe(false)
    expect(isValidPhoneMx('abc')).toBe(false)
  })
})

describe('isValidEmail', () => {
  it('acepta correos válidos', () => {
    expect(isValidEmail('nombre@correo.com')).toBe(true)
    expect(isValidEmail('a.b+tag@dominio.mx')).toBe(true)
  })
  it('rechaza correos incompletos', () => {
    expect(isValidEmail('nombre@correo')).toBe(false)
    expect(isValidEmail('nombre.com')).toBe(false)
    expect(isValidEmail('@correo.com')).toBe(false)
  })
})

describe('validateContact', () => {
  it('pasa con nombre, teléfono y consentimiento', () => {
    expect(validateContact(valid)).toEqual({})
  })
  it('exige el nombre', () => {
    expect(validateContact({ ...valid, name: '  ' }).name).toBeTruthy()
  })
  it('exige teléfono válido', () => {
    expect(validateContact({ ...valid, phone: '123' }).phone).toBeTruthy()
  })
  it('el correo es opcional pero si viene debe ser válido', () => {
    expect(validateContact({ ...valid, email: '' }).email).toBeUndefined()
    expect(validateContact({ ...valid, email: 'mal' }).email).toBeTruthy()
  })
  it('exige aceptar el aviso de privacidad', () => {
    expect(validateContact({ ...valid, privacy: false }).privacy).toBeTruthy()
  })
  it('acumula varios errores a la vez', () => {
    const errors = validateContact(EMPTY_CONTACT)
    expect(Object.keys(errors)).toEqual(
      expect.arrayContaining(['name', 'phone', 'privacy']),
    )
  })
})
