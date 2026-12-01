import { site, whatsappUrl } from '../config/site'
import { ContactForm } from './ContactForm'
import { Icon } from './Icon'

export function Contact() {
  const showPending = import.meta.env.DEV
  return (
    <section id="contacto" className="section section-contact" aria-labelledby="contacto-title">
      <div className="container">
        <div className="contact-panel" data-reveal>
          <div className="contact-copy">
            <p className="eyebrow eyebrow-dark">Contacto</p>
            <h2 id="contacto-title">Cuéntanos qué proceso quieres mejorar</h2>
            <p className="contact-lead">
              Descríbenos brevemente cómo lo hacen hoy. Revisamos tu caso y te proponemos una primera plática para
              entender tu operación.
            </p>

            <ul className="contact-list">
              {whatsappUrl ? (
                <li>
                  <a href={whatsappUrl} className="btn btn-light" target="_blank" rel="noopener noreferrer">
                    <Icon name="whatsapp" size={20} />
                    Escríbenos por WhatsApp
                  </a>
                </li>
              ) : (
                showPending && (
                  <li className="config-pending">
                    <Icon name="whatsapp" size={18} />
                    WhatsApp pendiente: agrega el número en <code>src/config/site.ts</code>
                  </li>
                )
              )}
              {site.contact.phone && (
                <li>
                  <a href={`tel:+52${site.contact.phone.replace(/\s/g, '')}`} className="contact-item">
                    <Icon name="mobile" size={20} />
                    {site.contact.phone}
                  </a>
                </li>
              )}
              {site.contact.email && (
                <li>
                  <a href={`mailto:${site.contact.email}`} className="contact-item">
                    <Icon name="mail" size={20} />
                    {site.contact.email}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  )
}
