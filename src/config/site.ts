/**
 * Configuración editable de JUB Solutions.
 * Cambia aquí los datos de contacto; el resto del sitio los toma de este archivo.
 * Los campos vacíos ('') se ocultan automáticamente en producción.
 */
type SiteConfig = {
  name: string; tagline: string; url: string
  contact: { email: string; phone: string; whatsapp: string; whatsappMessage: string }
  form: { endpoint: string }
}

export const site: SiteConfig = {
  name: 'JUB Solutions',
  tagline: 'Consultora Tecnológica',
  url: 'https://jubsolutions.mx', // PENDIENTE: dominio definitivo (úsalo también en index.html)

  contact: {
    /** Correo público, p. ej. 'hola@jubsolutions.mx'. PENDIENTE */
    email: '',
    /** Teléfono visible, p. ej. '951 123 4567'. PENDIENTE */
    phone: '951 640 6010',
    /** WhatsApp en formato internacional sin espacios ni '+', p. ej. '5219511234567'. PENDIENTE */
    whatsapp: '529516406010',
    whatsappMessage:
      'Hola, JUB Solutions. Me interesa platicar sobre un proyecto para mejorar un proceso de mi negocio.',
  },

  form: {
    /**
     * Endpoint que recibe el formulario por POST (JSON), p. ej. Formspree:
     * 'https://formspree.io/f/xxxxxxx'. Mientras esté vacío, el formulario
     * valida los campos pero NO confirma envíos.
     * También puede definirse con la variable de entorno VITE_FORM_ENDPOINT (.env).
     */
    endpoint: import.meta.env.VITE_FORM_ENDPOINT ?? '',
  },
}

export const whatsappUrl = site.contact.whatsapp
  ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(site.contact.whatsappMessage)}`
  : ''

export const navLinks = [
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#como-trabajamos', label: 'Cómo trabajamos' },
  { href: '#contacto', label: 'Contacto' },
] as const
