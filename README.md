# JUB Solutions · Sitio web

Landing de JUB Solutions hecha con React, TypeScript y Vite.

## Uso

```bash
npm install
npm run dev       # desarrollo en http://localhost:5173
npm run build     # versión de producción en dist/
npm run preview   # revisar la versión de producción
```

## Datos que debes completar

Todo está en **`src/config/site.ts`**:

| Campo | Para qué sirve |
| --- | --- |
| `contact.whatsapp` | Número en formato internacional sin `+` ni espacios (ej. `5219511234567`). Activa el botón de WhatsApp con mensaje inicial. |
| `contact.whatsappMessage` | Mensaje con el que se abre la conversación. |
| `contact.email` / `contact.phone` | Se muestran en contacto y pie de página cuando tienen valor. |
| `form.endpoint` | URL que recibe el formulario por POST en JSON (Formspree, Getform, una función propia, etc.). También puede ir en `.env` como `VITE_FORM_ENDPOINT`. |
| `url` | Dominio definitivo. |

Los campos vacíos se ocultan en producción. En `npm run dev` aparece un aviso punteado mientras falte el WhatsApp.

**Formulario:** valida los campos y muestra los errores junto a cada uno. Sin `endpoint` configurado muestra «El envío en línea todavía no está disponible» y **no** confirma el envío. Con endpoint muestra «Enviando…», luego el mensaje de éxito, o un error si el servidor falla.

**Dominio:** si el dominio no es `jubsolutions.mx`, reemplázalo en `index.html` (canonical, Open Graph, Twitter y JSON-LD).

## Logo y recursos

- `public/images/LOGOJUB.png`: tu logo recortado y con fondo transparente (proporción 1661×470).
- `logo-jub-320/640.webp|png`: versiones optimizadas que usa el sitio.
- `logo-jub-light-320/640.webp|png`: versión clara del logo para la cabecera sobre fondo oscuro.
- `og-jub-solutions.jpg`: imagen 1200×630 para compartir en redes.
- `favicon-32.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`: iconos hechos con el símbolo hexagonal.

## Estructura

```
src/
  config/site.ts          ← datos editables
  components/             ← Header, Hero, Services, Examples, Process, Contact, ContactForm, Footer
  hooks/useReveal.ts      ← animación de entrada (respeta movimiento reducido)
  index.css               ← paleta, tipografía y estilos
```

## Accesibilidad

HTML semántico, enlace «Saltar al contenido», menú móvil con `aria-expanded` que se cierra con Esc y devuelve el foco, foco visible, errores asociados a cada campo con `aria-describedby` y soporte para `prefers-reduced-motion`.
