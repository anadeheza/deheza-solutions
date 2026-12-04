# Iteración 2

Registro de lo pedido en la reunión con el contratista, lo que se implementó, las respuestas a las dudas y lo que falta.

## Estado rápido

| Área | Estado |
| --- | --- |
| WhatsApp flotante | Hecho. Número cargado. |
| LinkedIn | Hecho. URL cargada. |
| Instagram | Icono hecho. **Falta la URL.** |
| Idioma ES/EN | Hecho (banderas AR / US). |
| Tarjetas Optimizamos / Transformamos / Ordenamos | Hecho (juntas, popup, cambian de idioma). |
| Formulario | Sigue siendo `mailto`. **No se guarda nada.** |
| Blog | **Pendiente.** A decidir cómo se publica. |

---

## 1. Botón flotante de WhatsApp

**Pedido:** un logo flotante para que los clientes escriban más fácil.

**Qué se hizo:** botón circular verde fijo abajo a la derecha (`src/components/WhatsAppButton.tsx`). Abre WhatsApp con un mensaje inicial, traducido según el idioma.

**Dato cargado** en `src/config.ts`:

```ts
whatsapp: '5493416411461'
```

---

## 2. Redes sociales (LinkedIn e Instagram)

**Pedido:** sumar LinkedIn e Instagram.

**Qué se hizo:** iconos en el footer (`src/components/SocialLinks.tsx`).

- LinkedIn: `https://www.linkedin.com/in/eduardo-deheza-72a83313/`
- Instagram: vacío. El icono lleva a `#contacto` hasta que se cargue la URL:

```ts
instagram: 'https://www.instagram.com/...',
```

---

## 3. Sección Blog

**Pedido:** una sección “Blog” para publicar escritos. Quedó para el final.

**Qué se hizo:** nada en el código. No hay ruta, listado ni panel de carga.

**Hay que decidir antes de construirlo:**

1. Si los posts los carga él solo (CMS, tipo Sanity / Notion / un admin) o se suben archivos Markdown al repo.
2. Si el blog es una página `/blog` + `/blog/slug` o un bloque más en la landing.
3. Recién ahí armar listado, detalle y el flujo de publicación.

---

## 4. Cambio de idioma (español / inglés)

**Pedido:** que el usuario pueda pasar la web entre español e inglés.

**Qué se hizo:**

- Toggle en el header con las banderas de Argentina y Estados Unidos (`src/components/LanguageToggle.tsx`).
- Diccionario ES/EN en `src/i18n/translations.ts`.
- Preferencia guardada en `localStorage` (`deheza-lang`).
- Navbar, hero, secciones, formulario, footer, WhatsApp y título de la pestaña cambian de idioma.
- Las tarjetas también: en inglés se leen OPTIMIZE / TRANSFORM / ORGANIZE, y el popup se traduce.

El gráfico de marca (sonrisas, red, wordmark) se mantiene. Textos se editan en `src/i18n/translations.ts`.

---

## 5. Tarjetas Optimizamos / Transformamos / Ordenamos

**Pedido:** que se vean como la pieza original, juntas, pero que cada panel actúe por separado. Al pasar el mouse, un popup con descripción.

**Qué se hizo:**

- Se reconstruyeron en vector (`src/components/PillarsGraphic.tsx`) para que se vean nítidas, del mismo tamaño que el bloque original (no a todo el ancho de la página).
- Visualmente es un solo recuadro; cada tercio es clickeable/hoverable.
- Al hover (desktop) o al toque (celular) aparece un overlay con título y descripción.
- Las sonrisas conectan las tarjetas (mitad y mitad sobre el divisor), con la flecha en el borde superior izquierdo.
- Wordmark `deheza` + `solutions`: colores distintos, **deheza** regular y **solutions** bold.
- Cambian de idioma con el toggle.

Copy del popup (ES). Se edita en `src/i18n/translations.ts`:

- **Optimizamos:** detectar procesos ineficientes y cuellos de botella.
- **Transformamos:** involucrarse en el funcionamiento real y proponer soluciones concretas.
- **Ordenamos:** aclarar roles, comunicación y objetivos.

---

## 6. ¿Dónde se guardan los datos del formulario?

**Hoy no se guardan en ningún lado.** No hay base de datos, backend ni servicio de mails.

Al enviar, la página arma un `mailto:` a `edeheza70@gmail.com` (el valor de `site.email`) con nombre, email, empresa y mensaje. Eso **abre el cliente de correo del usuario**. El mensaje solo sale si esa persona aprieta enviar en su mail.

Implicancias:

- Nada queda guardado en el sitio ni en un servidor nuestro.
- Si el visitante no tiene mail configurado, el envío falla.
- No hay bandeja de entrada propia de la web ni aviso automático, salvo que el visitante complete el envío.

**Opciones para que “llegue solo”:**

| Opción | Qué hace | Qué hay que decidir |
| --- | --- | --- |
| Formspree / Getform / Basin | El form pega a un servicio y llega un mail | Cuenta y destino |
| EmailJS | Igual, desde el frontend | Claves en el cliente |
| Netlify/Vercel Forms | Solo si se hostea ahí | Plataforma de deploy |
| Backend propio | Guarda en DB y manda mail | Más trabajo, más control |

Recomendación: un servicio tipo Formspree o el form nativo del host.

---

## Archivos clave de esta iteración

| Área | Archivos |
| --- | --- |
| WhatsApp | `src/components/WhatsAppButton.tsx`, `src/config.ts` |
| Redes | `src/components/SocialLinks.tsx`, footer |
| Idioma | `src/i18n/translations.ts`, `src/i18n/LanguageContext.tsx`, `src/components/LanguageToggle.tsx` |
| Tarjetas | `src/components/PillarsGraphic.tsx`, `src/sections/Pillars.tsx` |
| Formulario | `src/sections/Contact.tsx` |
| Contacto / redes | `src/config.ts` |

---

## Qué falta

1. **URL de Instagram** en `src/config.ts` (si la tiene).
2. **Blog:** decidir CMS vs Markdown, y si es página aparte o bloque en la landing. Recién después se construye.
3. **Formulario que envíe solo:** si no quieren depender del mail del visitante, conectar Formspree (u otro) y dejar el `mailto`.
4. **Revisar copy** de los popups y de las traducciones EN con el contratista, si quiere otro tono.

## Plan sugerido

1. Cargar Instagram (un dato).
2. Blog, cuando se cierren las decisiones de arriba.
3. Formulario automático, si lo piden.
