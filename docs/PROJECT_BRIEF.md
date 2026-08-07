# PROJECT_BRIEF — Odontología Lupita & Pepe (Endodoncia + Odontología Integral, Uruapan)

> Documento basado en la plantilla `Frontend_Master-Plan/templates/PROJECT_BRIEF.md`, pre-llenado a partir de la investigación de mercado (ver §7) y con propuestas de diseño listas para la Fase 2.
>
> **Convenciones de estado:** `✅ propuesta` = decisión propuesta con fundamento en la investigación, lista para validar · `⚠️ PENDIENTE` = requiere dato del cliente/usuario — **bloquea Fase 2 si queda vacío** · `libre` = queda a criterio de la Fase 2.

## 0. Defaults de portafolio (pre-llenados; corregir solo si el proyecto difiere)

- **Autor:** `RaymondMR` (GitHub: `github.com/RaymondMR`).
- **Licencia:** `Privada — sin archivo LICENSE` (repo privado; sin LICENSE rige "todos los derechos reservados").
- **Dominio base ✅ CONFIRMADO (2026-08-07):** `https://sr-odontologia.com` (dominio propio; ver §5).

## 1. Datos del proyecto

- **Nombre del proyecto ✅ CONFIRMADO:** `Odontología Lupita & Pepe` (define `VITE_APP_NAME`; repo sugerido `odontologia-lupita-pepe-frontend`). Marca de consultorio con **dos profesionales** (de ahí las dos cédulas — ver §3): la especialidad en endodoncia es el servicio estrella dentro de la oferta de odontología integral. `PENDIENTE`: nombre completo y rol de cada doctor (se asume Dra. Lupita Razo = endodoncista, por la certificación; confirmar quién es Pepe y qué servicios atiende).
- **Modalidad ⚠️:** `A — sin backend` (sitio de contenido estático; agendamiento vía WhatsApp + formulario con servicio externo — ver §3 y §6).
- **Descripción en una frase ⚠️:** `Sitio web de Odontología Lupita & Pepe en Uruapan, consultorio con especialidad certificada en endodoncia, que convierte visitantes con dolor o necesidad dental en citas agendadas, ofreciendo también los servicios de odontología general (diagnóstico, limpieza, extracciones, estética dental).`
- **Audiencia:** `Pacientes adultos (25–65 años) en Uruapan, Michoacán (zona/colonias por confirmar con el domicilio exacto); idioma español; contexto de uso mayoritariamente móvil (buscan "endodoncia Uruapan", "dentista cerca de mí" o "me duele una muela" desde el celular, muchas veces con dolor activo y prisa). Segmentos secundarios: (a) pacientes remitidos por otros dentistas de Uruapan — requieren sección propia, patrón B2B observado en endodoncia-mexico.com; (b) pacientes de estética dental, más jóvenes, orientados a antes/después. Sin componente de turismo dental: sitio solo en español.`
- **Único trabajo principal del sitio ⚠️:** `Que el visitante agende una cita (por WhatsApp o formulario) en menos de 1 minuto desde que entra. Toda decisión de diseño se mide contra esto.`

## 2. Identidad y tono

- **3 atributos emocionales ⚠️ (✅ propuesta):** `1. Confianza (certificación, tecnología, resultados verificables) 2. Calma (anti-miedo al "tratamiento de conducto": tono cálido, sin juzgar, "sin dolor") 3. Precisión (microendodoncia: especialista, no generalista improvisado)`. Fundamento: la AAE y los endodoncistas premium de EE.UU. venden *alivio emocional* y *salvar el diente natural*, no procedimientos (§7).
- **Identidad existente:** `No — libertad total` (el cliente no tiene logo ni fotos todavía; se usan provisionales — ver §3 "Imágenes / assets" — y se sustituyen cuando entregue el material real).
- **Paleta deseada (✅ propuesta, sustituible si el cliente trae manual de marca):**
  - **Base primaria — azul petróleo `#345E7D`** (confianza clínica, sobriedad; tomado de Remitiendo Microendodoncia, el mejor referente endo MX).
  - **Secundaria — teal `#178596`** (salud, frescura; para iconos, links y estados hover).
  - **Fondo cálido — crema `#F7F5E7`** (rompe el "blanco de hospital"; patrón premium EE.UU.: paletas cálidas tipo Tend).
  - **Acento de acción — ámbar `#E8A33D`** (SOLO en accionables: botones "Agenda tu cita", highlights; inspirado en el dorado `#F1B45F` de Dentology y el naranja `#F37A34` de Rocío Leyva — es lo que diferencia al sitio del "mar azul" de clínicas genéricas).
  - **Neutros:** carbón `#1F232B` (texto) y grises `#5D6B75` / `#E9EEF2` (texto secundario, bordes, fondos alternos).
  - Regla funcional (Master Plan): base neutra + acento exclusivamente en accionables.
- **Tipografía deseada (✅ propuesta, self-hosted vía `@fontsource-variable/*`, máx. 2–3 familias — STACK §8):**
  - **Titulares:** `Montserrat Variable` (sans geométrica; estándar de facto en dental MX/premium: Perusquía, Dental Perfect, dentalia).
  - **Cuerpo/UI:** `Inter Variable` (legibilidad móvil superior; alternativa válida: usar Montserrat para todo y reducir a 2 familias).
  - **Acento editorial (opcional, 3ª familia):** `Fraunces` o `Noto Serif Display` solo para citas/testimonios y la frase del hero — señal "boutique" (patrón Grand Street Dental / Dental Perfect).
- **Referencias (investigación completa en §7):**
  - `https://endodontia-mexico.com` (Remitiendo, CDMX) — paleta sobria clínico-premium y doble audiencia paciente/dentista que refiere.
  - `https://hellotend.com` (NYC) — tono anti-culpa ("no judgement"), reseñas cuantificadas, transparencia de precios.
  - `https://endodonticexcellence.com` (Reston, VA) — cada sección responde a un miedo concreto; quiz "¿necesitas un tratamiento de conducto?"; amenidades de confort.
  - `https://aae.org/patients` — narrativa "salva tu diente natural" + educación por síntomas.

## 3. Contenido

- **Secciones / páginas requeridas ⚠️ (✅ propuesta — landing de una página con anclas + páginas legales):**
  1. **Hero** — propuesta de valor anti-miedo: «Endodoncia sin dolor. Salva tu diente natural.» + doble CTA (Agenda tu valoración / WhatsApp) + sello de confianza (certificación).
  2. **Barra de confianza** — cifras en grande (patrón Dentegra): `5 años de experiencia comprobada` ✅ · `Certificación Consejo Mexicano de Endodoncia` `PENDIENTE` (el número 5514689 era provisional; se retiró del sitio el 2026-08-06 y se reinstala al recibir el real) · reseñas Google (`PENDIENTE` perfil; sin dato no se publica).
  3. **"¿Te duele un diente?"** — navegación por síntoma/problema en primera persona (patrón Sakar/AAE: "me duele al morder", "me dijeron que hay que extraerlo", "tengo sensibilidad al frío/calor") que lleva al servicio correcto. Reduce la ansiedad del paciente con dolor.
  4. **Servicios** — grid de cards con icono + frase de beneficio (no de procedimiento) + "Ver más": **Endodoncia (destacada, card doble)** · Limpieza y prevención · Diagnóstico y radiografías · Extracciones · Estética dental (blanqueamiento, carillas, diseño de sonrisa) · Resinas y restauraciones · Urgencias dentales.
  5. **Especialidad: Endodoncia** — sección dedicada: qué es, microscopio/tecnología, "sin dolor", "conserva tu pieza natural", certificación Consejo Mexicano de Endodoncia (`PENDIENTE` el número real — el provisional se retiró el 2026-08-06), y sub-bloque **"¿Eres dentista? Refiere a tu paciente"** (B2B).
  6. **Por qué elegirnos / tecnología** — microscopio, radiografía digital, instrumentación rotatoria NiTi (beneficio traducido a lenguaje paciente debajo del término técnico).
  7. **Conoce al equipo (Lupita & Pepe)** — fotos, cédulas profesionales (`PENDIENTE` las reales: los números provisionales se retiraron del sitio el 2026-08-06; una por doctor), especialidad y certificación de endodoncia, años de experiencia, frase personal de cada uno (patrón marca personal MX). `PENDIENTE`: nombre completo y rol de cada doctor.
  8. **Testimonios** — reseñas reales de Google embebidas o citadas con nombre (`PENDIENTE`: capturas/enlaces; provisionales marcados).
  9. **Formas de pago / inversión** — política ✅ CONFIRMADA: los costos y formas de pago se aclaran en la primera entrevista. El copy lo convierte en beneficio en lugar de ocultarlo: «En tu primera valoración recibes tu diagnóstico y tu plan de tratamiento con costos claros, sin compromiso». La FAQ responde "¿cuánto cuesta?" con esta misma política.
  10. **FAQ** — ¿duele un tratamiento de conducto? ¿cuánto cuesta? ¿cuántas citas? ¿qué pasa si mejor extraen el diente? ¿aceptan mi seguro?
  11. **Ubicación y contacto** — mapa embebido, dirección, horarios, teléfono con formato `+52`, estacionamiento, CTA final.
  12. **Footer legal** — aviso de privacidad (obligatorio en MX — LFPDPPP), créditos, aviso de que la información no sustituye consulta médica (COFEPRIS: cuidar claims publicitarios en salud).
- **Textos:** `A generar en la Fase 2` (copy en español, segunda persona, frases cortas, tono anti-culpa; beneficio en el titular + técnica como prueba debajo — patrón validado en §7).
- **Claims medibles diferenciadores:** `5 años de experiencia comprobada` ✅ · `Certificación del Consejo Mexicano de Endodoncia` — `PENDIENTE` el número real: el 5514689 era inventado y se retiró del sitio el 2026-08-06 (barra de confianza, sección de endodoncia, equipo, sello del footer y og-cover); se reinstala en una sola pasada al recibirlo — cuando exista, es EL diferenciador del sector · `Cédulas profesionales` — `PENDIENTE` las reales: los números previos (1829759/1829765) eran provisionales inventados y se retiraron del sitio el 2026-08-06 (riesgo COFEPRIS); irán visibles en el footer cuando lleguen las reales (práctica estándar en sitios médicos MX serios). Aún `PENDIENTE` (opcionales; publicar solo si el cliente los proporciona): número de endodoncias/pacientes atendidos, tasa de éxito, cifra de reseñas de Google. **Regla:** claims vacíos tipo "calidad y profesionalismo" no se publican sin dato que los sostenga.
- **Imágenes / assets disponibles:** `no hay — se usan provisionales (abajo) y se sustituyen por fotos reales en cuanto el cliente las entregue` (formato final WebP/AVIF).
  - **Logo provisional (✅ propuesta):** wordmark SVG generado en Fase 2 — monograma "L&P" dentro de un círculo teal + texto "Odontología Lupita & Pepe" en Montserrat (variante secundaria con descriptor "Endodoncia · Odontología Integral"). Sin bitmap, escalable, reemplazable por el logo real sin tocar layout.
  - **Fotos provisionales (✅ propuesta):** banco de imágenes libre (Unsplash/Pexels) con estas búsquedas: `dental clinic interior modern`, `dentist microscope`, `dental equipment close up`, `dentist patient smiling consultation`, `dental xray`, `dentist portrait professional`. Criterios: tonos cálidos coherentes con la paleta (evitar azul clínico frío), personas reales sonriendo con naturalidad, nada de stock de "sonrisa con fondo blanco" genérico (marcador #1 de sitio barato). Toda imagen provisional se documenta en el código con `<!-- TODO: reemplazar con foto real del consultorio -->` y se centraliza en un archivo de assets para sustitución en una sola pasada.
  - **Testimonios provisionales:** iniciales en avatar generado (sin fotos de personas falsas) + texto marcado como ejemplo hasta tener reseñas reales de Google.
- **Datos de contacto y legales (✅ CONFIRMADOS salvo lo indicado):** WhatsApp/teléfono `+52 443 402 4856` (`wa.me/524434024856`) · ciudad: **Uruapan, Michoacán** ✅ (confirmada 2026-08-06) · **domicilio exacto ✅ (2026-08-07):** Perú 1357, Los Ángeles, consultorio 7, Uruapan, Michoacán, C.P. 60160 · **redes sociales ✅ (2026-08-07):** Facebook `facebook.com/profile.php?id=100092022921210` e Instagram `@sr.odontologiageneral` · `PENDIENTE`: email, horarios (el link de Google Maps se generó como búsqueda del domicilio; sustituir por el link de ficha de Google Business si se crea). **Legales ✅:** se adapta el aviso de privacidad de `Resources/aviso-privacidad.html` (plantilla LFPDPPP ya usada en otro proyecto) con estos cambios: (1) responsable = **Odontología Lupita & Pepe**, con domicilio en Uruapan (el exacto se agrega al confirmarse); (2) contacto ARCO = WhatsApp `+52 443 402 4856`; (3) **agregar cláusula de datos personales sensibles** — un consultorio dental trata datos de salud, que la LFPDPPP clasifica como sensibles y exigen consentimiento expreso del titular (el aviso original no los contempla: declarar que los datos de salud solo se recaban en consulta/expediente clínico, nunca a través del sitio web); (4) finalidades = agendar y confirmar citas, atender solicitudes de información, elaborar presupuestos e integrar el expediente clínico; (5) datos recabados por el sitio = nombre, teléfono, correo y la descripción del padecimiento que el visitante decida compartir.
- **Destino del formulario de contacto (modalidad A) (✅ CONFIRMADO):** `híbrido — WhatsApp como canal primario: botón flotante + enlaces https://wa.me/524434024856?text=... con mensaje prellenado de atribución ("Hola, vengo de la página web de Odontología Lupita & Pepe, quiero agendar una cita" — patrón Rocío Leyva, permite medir conversión) + formulario con servicio externo (Web3Forms o Formspree) como canal secundario para quien prefiera escribir.` Dato bloqueante resuelto ✅ (WhatsApp `+52 443 402 4856`).

## 4. Solo modalidad B

`N/A` (modalidad A).

## 5. Despliegue

- **Repo GitHub privado:** `Se crea en la Fase 0/3` (rama de producción `main`).
- **Dominio ✅ CONFIRMADO (2026-08-07):** `https://sr-odontologia.com` (dominio propio del cliente; ya aplicado en `index.html`, `robots.txt`, `sitemap.xml` y `.env.example`).
- **Variables `VITE_*` conocidas:** `VITE_APP_NAME`, `VITE_APP_URL` (nunca secretos — STACK §7).

## 6. Restricciones y notas

- **Idioma:** español (MX). Considerar microcopy de inglés solo si hay turismo dental (`PENDIENTE` según ciudad).
- **Regulatorio salud MX:** evitar claims absolutos ("100% sin dolor", "el mejor") no sustentables; incluir leyenda "la información de este sitio no sustituye una consulta"; cédula profesional visible en el footer (práctica estándar en sitios médicos MX serios).
- **WhatsApp flotante:** infraestructura básica del mercado mexicano — presente en casi todos los consultorios analizados; con mensaje prellenado de atribución para medir conversión.
- **Accesibilidad y performance:** no negociables (patrón premium EE.UU.: Aventura Dental Arts ganó Awwwards con accesibilidad 7.8 y WPO 8.6). Contraste AA, SSR/contenido servible sin JS, imágenes WebP/AVIF, mobile-first.
- **SEO local:** title/description únicos por sección, teléfono con formato internacional `+52` (click-to-call), datos estructurados `Dentist`/`LocalBusiness` (schema.org), ciudad y colonia en el copy. Errores observados a evitar: títulos genéricos duplicados, sitios 100% JS sin contenido servible, múltiples teléfonos sin jerarquía (un solo número + WhatsApp).
- **Disparador de migración A → B (declaración obligatoria):** `cuando el consultorio quiera agendamiento en línea propio con calendario real, portal de pacientes (expediente, recordatorios), o un blog administrado por la Dra.`

---

## 7. Anexo — Investigación de mercado (fuentes y síntesis)

> Base de las decisiones de este brief. 14 sitios mexicanos y 8+ estadounidenses analizados (fetch directo de HTML/CSS para hex y fuentes; Wayback Machine y casos de estudio de agencias para los que bloquean bots).

### 7.1 Sitios analizados — México

| Sitio | Paleta / tipografía | Lección principal |
|---|---|---|
| **dentalia.com** (60+ clínicas) | `#008FFF` / navy `#002347` | Quita objeciones en el homepage: MSI por montos ($3,000→3m, $9,000→6m, $18,000→12m), diagnóstico gratis como gancho, FAQ extenso |
| **sakardental.mx** (Polanco, 45 años) | `#48A3DB`, Roboto | Navegación por *problema* ("me duele", "rechino los dientes"); garantía 5 años escrita + ISO 9001 como pruebas duras |
| **dentology.com.mx** (Polanco) | dorado `#F1B45F` + verde-carbón `#243331` | Estética "boutique": vende experiencia anti-ansiedad, no procedimientos |
| **ordental.com.mx** (desde 1976) | turquesa `#02B8BF` | Página "Primera cita" (qué esperar) reduce fricción del paciente nuevo |
| **dentalperfect.com.mx** | `#001489` + menta `#00FF95`, Poppins | WhatsApp + widget Doctoralia; *error a evitar:* title SEO genérico |
| **smilemore.mx** (GDL) | navy `#050A30` + violeta `#5B50E6` | Copy endo: "tratamiento de conductos sin dolor. Salva tu pieza dental natural" |
| **clinicadentalsg.com.mx** (GDL) | terracota `#C17A56` + carbón | Ancla de precio ("limpieza desde $600") + WhatsApp con mensajes prellenados |
| **draalondrarobles.com** (GDL) | pastel suave | Modelo marca personal de un solo especialista |
| **clinicaiden.com.mx** (MTY) | — | Landing `/agendar` dedicada separada del sitio institucional |
| **endodoncia-mexico.com** (Interlomas) | `#345E7D` / teal `#178596` / crema `#F7F5E7` | **Referente #1 para este proyecto**: microscopio como eje del mensaje, doble audiencia (paciente + dentista que refiere) |
| **endodonciaperusquia.com** | cian `#00CAE0` + violeta, Montserrat/Poppins | Certificación Consejo Mexicano como diferenciador #1 |
| **endodonciaconmicroscopio.com.mx** | `#398FFC`, Roboto | SEO por tecnología (dominio = keyword) |
| **rocioleyvaendodoncia.com** | `#1F232B` + naranja `#F37A34` | WhatsApp con mensaje prellenado de atribución ("vengo de la página web…") |
| **alineadores.mx/endodoncista** | — | Especificidad técnica + cifra: "tasa de éxito superior al 95%, NiTi, obturación termoplástica" |

### 7.2 Sitios analizados — EE.UU.

| Sitio | Lección principal |
|---|---|
| **hellotend.com** (NYC) | Vende *alivio emocional* ("no judgement, ever"); "+8,000 5-star reviews" integradas; insurance checker; paleta tierra cálida (Red Dot award) |
| **grandstreetdental.com** (Brooklyn) | Estética galería de arte; prensa de prestigio como prueba social; accessibility statement en footer |
| **aae.org/patients** | "Specialists in Saving Teeth": anti-miedo con narrativa de salvar lo natural + evidencia científica + testimonios "zero pain" + educación por síntoma |
| **endodonticexcellence.com** (VA) | **Referente endo #1**: quiz "¿necesitas un root canal?", tecnología con nombre (CBCT, microscopio 25x, GentleWave), amenidades de confort explícitas (Netflix en techo, manta, aromaterapia), 5.00/5 con 802 reseñas, "con o sin seguro" |
| **Aventura Dental Arts** (Miami, Awwwards SOTD) | Un sitio dental puede ser premiado con animación de scroll + tipografía SIN sacrificar accesibilidad (7.8) ni WPO (8.6); paleta de solo 2 colores |
| **Beam Street** (NYC) | *Contraejemplo:* SPA 100% JS sin SSR = SEO/accesibilidad muertos |
| **Delmain "20 Best Dental Websites 2026"** | Datos duros: los mejores convierten 12–16% (media ~4%); mobile-first + trust builders + online booking + velocidad |
| **My Social Practice (6 endodoncistas)** | Foto real del equipo como hero, Google reviews en homepage, "Request an Appointment" above the fold, WebP |

### 7.3 Síntesis — qué hacen los mejores

1. **El hero vende emoción, no odontología** — "salva tu diente natural", "sin dolor", "sin juicio".
2. **Prueba social cuantificada e inmediata** — reseñas de Google verificables con cifra > testimonios anónimos.
3. **El miedo al conducto se diseña** — quiz de síntomas, evidencia de seguridad, testimonios "indoloro", confort explícito.
4. **Tecnología como credencial** — microscopio/CBCT/NiTi con beneficio traducido a lenguaje paciente.
5. **Transparencia económica** — MSI, aseguradoras, "con o sin seguro"; en MX es la pregunta #1.
6. **CTA rey: "Agenda tu cita"** (tú, repetido tras cada sección, header sticky) + **WhatsApp flotante con mensaje prellenado** (infraestructura básica en MX).
7. **Fotografía real siempre** — el stock genérico es el marcador #1 de sitio barato.
8. **Doble audiencia en endodoncia** — paciente con dolor + dentista que refiere (sección B2B).
9. **Paleta cálida y restringida con acento único en accionables** — huida del azul clínico por defecto.
10. **Accesibilidad + WPO ya son requisito premium**, no opcional.

### 7.4 Errores observados a evitar

- Sitio 100% JS sin contenido servible (mata SEO y accesibilidad).
- Títulos SEO genéricos o duplicados.
- Múltiples teléfonos sin jerarquía — mejor un número + WhatsApp.
- Teléfonos sin formato internacional `+52` (rompe click-to-call).
- Ocultar formas de pago y precios orientativos.
- Copy centrado en el procedimiento sin traducir a beneficio ("obturación termoplástica" → "conservas tu diente, sin dolor").
- Depender de plantilla sin personalizar (azul Wix por defecto).

---

## 8. Cuestiones PENDIENTES de confirmar (resumen para el cliente)

> Resueltas en la última revisión ✅: nombre comercial (Odontología Lupita & Pepe), **ciudad (Uruapan, Mich. — corregido 2026-08-06; la dirección de Morelia era incorrecta)**, WhatsApp (+52 443 402 4856), claim de 5 años de experiencia, política de pagos (se aclara en la primera entrevista) y aviso de privacidad (se adapta el de `Resources/aviso-privacidad.html`, agregando cláusula de datos sensibles de salud). Resueltas el 2026-08-07 ✅: **dominio propio** (`sr-odontologia.com`), **domicilio exacto** (Perú 1357, Los Ángeles, consultorio 7, Uruapan, C.P. 60160), **redes sociales** (Facebook e Instagram) y **logo real** (`public/Logo.jpg`). ⚠️ **Cédulas profesionales y número de la Certificación CME volvieron a PENDIENTE** (2026-08-06): ambos eran provisionales inventados y se retiraron del sitio; no republicar hasta recibir los reales.

1. **Equipo:** nombre completo y rol de cada doctor (¿Lupita = endodoncia? ¿Pepe = odontología general?), una frase personal de cada uno para la sección "Conoce al equipo", y **sus cédulas profesionales reales** (las provisionales se retiraron del sitio el 2026-08-06).
2. ~~**Domicilio exacto**~~ ✅ (2026-08-07: Perú 1357, Los Ángeles, consultorio 7, Uruapan, C.P. 60160 — el link de Maps es búsqueda del domicilio; falta la ficha de Google Business si se crea). Sigue pendiente: **horarios**.
3. **Email** de contacto (si no habrá, el formulario secundario va solo a WhatsApp). ~~**Redes sociales**~~ ✅ (2026-08-07: Facebook `profile.php?id=100092022921210`, Instagram `@sr.odontologiageneral`).
4. **Primera valoración/entrevista:** ¿tiene costo? ¿qué incluye? (define el copy del CTA principal: "Agenda tu valoración" vs. "Agenda tu cita").
5. **Reseñas:** ¿existe perfil de Google Business con reseñas para embeber/citar?
6. **Claims opcionales:** número real de la **Certificación del Consejo Mexicano de Endodoncia** (prioritario — reinstala el sello y la barra de confianza completa), número de endodoncias/pacientes atendidos y tasa de éxito, si se desean publicar.
7. ~~**Dominio**~~ ✅ (2026-08-07: dominio propio `sr-odontologia.com`).
8. **Paleta/tipografía:** ¿se aprueban las propuestas del §2 o el cliente traerá manual de marca?
9. **Fotos reales:** fecha estimada de entrega (mientras tanto rigen las provisionales del §3). ~~**Logo**~~ ✅ (2026-08-07: `public/Logo.jpg` — ya en el Header y en la portada Open Graph).
