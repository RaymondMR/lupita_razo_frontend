import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import { LoaderCircle } from 'lucide-react'
import { services } from '../../data/services'
import { site } from '../../data/site'
import { whatsAppUrl } from '../../lib/whatsapp'
import { cn } from '../../lib/utils'
import { buttonClasses } from '../ui/button'

/**
 * Formulario de contacto (DESIGN_SPEC §9.12 y §12) — canal secundario de
 * agendamiento. Envía a Web3Forms (servicio externo, modalidad A); la
 * access key es pública por diseño y vive en VITE_WEB3FORMS_ACCESS_KEY.
 *
 * 4 estados: idle / enviando / éxito / error (con alternativa WhatsApp).
 */

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

interface FormFields {
  name: string
  phone: string
  email: string
  service: string
  message: string
  privacy: boolean
}

type FormErrors = Partial<Record<keyof FormFields, string>>

const EMPTY: FormFields = {
  name: '',
  phone: '',
  email: '',
  service: '',
  message: '',
  privacy: false,
}

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined

function validate(fields: FormFields): FormErrors {
  const errors: FormErrors = {}
  if (!fields.name.trim()) errors.name = 'Escribe tu nombre para saber cómo dirigirnos a ti.'
  const digits = fields.phone.replace(/\D/g, '').replace(/^52/, '')
  if (!/^\d{10}$/.test(digits))
    errors.phone = 'Escribe tu teléfono a 10 dígitos (ej. 443 123 4567).'
  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    errors.email = 'Revisa tu correo: parece incompleto (ej. nombre@correo.com).'
  if (!fields.privacy)
    errors.privacy = 'Necesitamos tu consentimiento para responderte.'
  return errors
}

const inputClasses = (hasError: boolean) =>
  cn(
    'h-12 w-full rounded-input border bg-bg-card px-4 text-body text-text-primary placeholder:text-text-secondary',
    hasError ? 'border-2 border-danger' : 'border-border-strong',
  )

export function ContactForm() {
  const [fields, setFields] = useState<FormFields>(EMPTY)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')

  function set<K extends keyof FormFields>(key: K, value: FormFields[K]) {
    setFields((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return // nunca doble submit

    const validation = validate(fields)
    setErrors(validation)
    if (Object.keys(validation).length > 0) return

    setStatus('sending')
    try {
      if (!ACCESS_KEY) throw new Error('Falta VITE_WEB3FORMS_ACCESS_KEY')
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Nueva solicitud de cita — ${fields.name}`,
          from_name: `Sitio web ${site.name}`,
          name: fields.name,
          phone: fields.phone,
          email: fields.email || undefined,
          service: fields.service || undefined,
          message: fields.message || undefined,
        }),
      })
      const data = (await res.json()) as { success?: boolean }
      setStatus(data.success ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="rounded-card border border-border bg-bg-card p-6 shadow-card md:p-8"
      >
        <h3 className="font-display text-lead font-semibold text-success">
          Recibimos tu mensaje
        </h3>
        <p className="mt-2 text-body text-text-body">
          Te contactamos el mismo día hábil. Si tu caso es una urgencia,
          escríbenos directo al WhatsApp{' '}
          <a
            href={whatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-link underline-offset-4 hover:text-link-hover hover:underline"
          >
            {site.phoneDisplay}
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-card border border-border bg-bg-card p-6 shadow-card md:p-8"
      aria-label="Formulario de contacto"
    >
      <h3 className="font-display text-lead font-semibold text-text-primary">
        ¿Prefieres escribirnos?
      </h3>
      <p className="mt-2 text-body text-text-body">
        Déjanos tus datos y te contactamos el mismo día hábil.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="cf-name" className="mb-1 block text-body font-medium text-text-primary">
            Nombre *
          </label>
          <input
            id="cf-name"
            type="text"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => set('name', e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'cf-name-error' : undefined}
            className={inputClasses(!!errors.name)}
          />
          {errors.name && (
            <p id="cf-name-error" className="mt-1 text-caption text-danger">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-phone" className="mb-1 block text-body font-medium text-text-primary">
            Teléfono *
          </label>
          <input
            id="cf-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="443 123 4567"
            value={fields.phone}
            onChange={(e) => set('phone', e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'cf-phone-error' : undefined}
            className={inputClasses(!!errors.phone)}
          />
          {errors.phone && (
            <p id="cf-phone-error" className="mt-1 text-caption text-danger">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-email" className="mb-1 block text-body font-medium text-text-primary">
            Correo (opcional)
          </label>
          <input
            id="cf-email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => set('email', e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'cf-email-error' : undefined}
            className={inputClasses(!!errors.email)}
          />
          {errors.email && (
            <p id="cf-email-error" className="mt-1 text-caption text-danger">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-service" className="mb-1 block text-body font-medium text-text-primary">
            Servicio de interés (opcional)
          </label>
          <select
            id="cf-service"
            value={fields.service}
            onChange={(e) => set('service', e.target.value)}
            className={inputClasses(false)}
          >
            <option value="">Aún no lo sé / otro</option>
            {services.map((s) => (
              <option key={s.id} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cf-message" className="mb-1 block text-body font-medium text-text-primary">
            ¿Qué te trae? (opcional)
          </label>
          <textarea
            id="cf-message"
            rows={3}
            value={fields.message}
            onChange={(e) => set('message', e.target.value)}
            className={cn(inputClasses(false), 'h-auto py-3')}
          />
          <p className="mt-1 text-caption text-text-secondary">
            No compartas historiales clínicos ni radiografías por este medio
            (ver aviso de privacidad).
          </p>
        </div>

        <div>
          <label className="flex min-h-11 items-start gap-3 text-body text-text-body">
            <input
              type="checkbox"
              checked={fields.privacy}
              onChange={(e) => set('privacy', e.target.checked)}
              aria-invalid={!!errors.privacy}
              aria-describedby={errors.privacy ? 'cf-privacy-error' : undefined}
              className="mt-1 h-5 w-5 shrink-0 accent-brand"
            />
            <span>
              Acepto el{' '}
              <Link
                to="/aviso-privacidad"
                className="font-medium text-link underline-offset-4 hover:text-link-hover hover:underline"
              >
                aviso de privacidad
              </Link>
              . *
            </span>
          </label>
          {errors.privacy && (
            <p id="cf-privacy-error" className="mt-1 text-caption text-danger">
              {errors.privacy}
            </p>
          )}
        </div>
      </div>

      {status === 'error' && (
        <div role="alert" className="mt-4 rounded-input border-2 border-danger bg-bg-card p-3">
          <p className="text-body text-danger">
            No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos directo
            al WhatsApp{' '}
            <a
              href={whatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline underline-offset-2"
            >
              {site.phoneDisplay}
            </a>
            .
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className={buttonClasses(
          'primary',
          'mt-6 w-full disabled:cursor-not-allowed disabled:opacity-40',
        )}
      >
        {status === 'sending' ? (
          <>
            <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
            <span className="sr-only">Enviando…</span>
          </>
        ) : (
          'Enviar mensaje'
        )}
      </button>
    </form>
  )
}
