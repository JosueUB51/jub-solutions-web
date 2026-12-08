import { site, whatsappUrl } from '../config/site'
import { Logo } from './Logo'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#inicio" aria-label="JUB Solutions, volver al inicio">
              <Logo width={250} variant="mark" />
            </a>
            <p>
              {site.name} · {site.tagline}
            </p>
          </div>

          <nav aria-label="Pie de página" className="footer-col">
            <p className="footer-title">Navegación</p>
            <ul>
              {[
                ['#inicio', 'Inicio'],
                ['#nosotros', 'Quiénes somos'],
                ['#que-hacemos', 'Qué hacemos'],
                ['#servicios', 'Servicios'],
                ['#como-trabajamos', 'Cómo trabajamos'],
                ['#preguntas', 'Preguntas frecuentes'],
                ['#contacto', 'Contacto'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <p className="footer-title">Contacto</p>
            <ul>
              {site.contact.email && (
                <li>
                  <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                </li>
              )}
              {site.contact.phone && (
                <li>
                  <a href={`tel:+52${site.contact.phone.replace(/\s/g, '')}`}>{site.contact.phone}</a>
                </li>
              )}
              {whatsappUrl && (
                <li>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </li>
              )}
              <li>
                <a href="#contacto">Formulario de contacto</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} {site.name}. Todos los derechos reservados.
          </p>
          <a href="#inicio" className="back-top">
            Volver arriba ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
