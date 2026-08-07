import { site } from '../data/site'
import { useDocumentMeta } from '../lib/useDocumentMeta'

/**
 * Aviso de privacidad LFPDPPP (DESIGN_SPEC §9.13), adaptado de
 * Resources/aviso-privacidad.html con los 5 cambios del brief §3:
 * responsable, contacto ARCO por WhatsApp, cláusula de datos sensibles de
 * salud, finalidades y datos recabados por el sitio.
 * Domicilio y C.P. confirmados 2026-08-07. TODO: revisión legal final del texto.
 */
export default function PrivacyPage() {
  useDocumentMeta(
    `Aviso de Privacidad — ${site.name}`,
    'Aviso de privacidad de Odontología Lupita & Pepe: qué datos recabamos, con qué finalidad y cómo ejercer tus derechos ARCO.',
  )
  return (
    <article className="mx-auto max-w-prose px-4 py-14 md:px-6 md:py-20">
      <h1 className="font-display text-h1 font-bold text-text-primary">
        Aviso de Privacidad
      </h1>
      <p className="mt-2 text-caption text-text-secondary">
        Última actualización: 6 de agosto de 2026
      </p>

      <p className="mt-6 text-body">
        En cumplimiento con la Ley Federal de Protección de Datos Personales en
        Posesión de los Particulares (LFPDPPP), se informa lo siguiente:
      </p>

      <h2 className="mt-10 font-display text-h3 font-semibold text-text-primary">
        1. Responsable del tratamiento de tus datos
      </h2>
      <p className="mt-3 text-body">
        <strong>{site.name}</strong>, con domicilio en {site.address}
        {site.postalCode ? `, C.P. ${site.postalCode},` : ','} es el responsable
        del tratamiento de tus datos personales. Puedes contactarnos por WhatsApp
        o teléfono al{' '}
        <a href={site.phoneHref} className="text-link underline underline-offset-2">
          {site.phoneDisplay}
        </a>
        .
      </p>

      <h2 className="mt-10 font-display text-h3 font-semibold text-text-primary">
        2. Datos personales que recabamos
      </h2>
      <p className="mt-3 text-body">
        Los únicos datos que recabamos a través de este sitio son los que tú nos
        proporcionas voluntariamente al contactarnos por WhatsApp o mediante el
        formulario de contacto:
      </p>
      <ul className="mt-3 list-disc space-y-1 pl-6 text-body">
        <li>Nombre completo.</li>
        <li>Número de teléfono.</li>
        <li>Correo electrónico (si decides proporcionarlo).</li>
        <li>La descripción de tu padecimiento que decidas compartir.</li>
      </ul>
      <p className="mt-3 text-body">
        Este sitio web no utiliza cookies de rastreo, no crea perfiles de
        usuario y no almacena tus datos en servidores propios.
      </p>

      <h2 className="mt-10 font-display text-h3 font-semibold text-text-primary">
        3. Datos personales sensibles (salud)
      </h2>
      <p className="mt-3 text-body">
        Los datos relacionados con tu salud son considerados datos personales
        sensibles por la LFPDPPP. <strong>Este sitio web no recaba datos
        clínicos.</strong> Tu información de salud (historial, diagnósticos,
        radiografías y expediente clínico) solo se recaba en consulta, con tu
        consentimiento expreso por escrito, y se resguarda conforme a la NOM-004
        del expediente clínico. Te pedimos no enviar historiales clínicos ni
        radiografías a través del formulario del sitio.
      </p>

      <h2 className="mt-10 font-display text-h3 font-semibold text-text-primary">
        4. Finalidades del tratamiento
      </h2>
      <p className="mt-3 text-body">
        <strong>Finalidades primarias (necesarias):</strong>
      </p>
      <ul className="mt-3 list-disc space-y-1 pl-6 text-body">
        <li>Agendar y confirmar tus citas.</li>
        <li>Atender tus solicitudes de información.</li>
        <li>Elaborar presupuestos de tratamiento.</li>
        <li>Integrar tu expediente clínico, cuando acudas a consulta.</li>
      </ul>
      <p className="mt-3 text-body">
        <strong>Finalidades secundarias:</strong> no utilizamos tus datos con
        fines de mercadotecnia ni publicidad sin tu consentimiento expreso.
      </p>

      <h2 className="mt-10 font-display text-h3 font-semibold text-text-primary">
        5. Transferencias de datos personales
      </h2>
      <p className="mt-3 text-body">
        No transferimos tus datos personales a terceros, salvo requerimiento de
        autoridad competente conforme a la ley. Ten en cuenta que si nos
        contactas por WhatsApp, esa plataforma es operada por Meta Platforms,
        Inc., y su uso se rige por la política de privacidad de WhatsApp, ajena
        a {site.name}.
      </p>

      <h2 className="mt-10 font-display text-h3 font-semibold text-text-primary">
        6. Derechos ARCO (Acceso, Rectificación, Cancelación y Oposición)
      </h2>
      <p className="mt-3 text-body">
        Tienes derecho a conocer qué datos personales tenemos de ti, para qué
        los utilizamos y las condiciones del uso que les damos (Acceso); a
        solicitar la corrección de tu información si está desactualizada, es
        inexacta o incompleta (Rectificación); a que se elimine cuando
        consideres que no se requiere para las finalidades señaladas
        (Cancelación), y a oponerte al uso de tus datos para finalidades
        específicas (Oposición).
      </p>
      <p className="mt-3 text-body">
        Para ejercer tus derechos ARCO o revocar tu consentimiento, envía tu
        solicitud por WhatsApp al{' '}
        <a href={site.phoneHref} className="text-link underline underline-offset-2">
          {site.phoneDisplay}
        </a>
        , indicando tu nombre completo y la descripción de tu solicitud.
        Daremos respuesta en un plazo máximo de 20 días hábiles.
      </p>

      <h2 className="mt-10 font-display text-h3 font-semibold text-text-primary">
        7. Cambios al presente aviso de privacidad
      </h2>
      <p className="mt-3 text-body">
        Cualquier modificación a este aviso se publicará en esta misma página,
        indicando la fecha de su última actualización. Te recomendamos
        consultarla periódicamente.
      </p>

      <h2 className="mt-10 font-display text-h3 font-semibold text-text-primary">
        8. Quejas ante la autoridad de protección de datos
      </h2>
      <p className="mt-3 text-body">
        Si consideras que tu derecho a la protección de datos personales ha
        sido lesionado, puedes acudir ante la autoridad garante en materia de
        transparencia y protección de datos personales en México.
      </p>
    </article>
  )
}
