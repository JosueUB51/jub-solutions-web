import { useState } from 'react'
import { Icon } from './Icon'

const faqs = [
  {
    q: '¿Cuánto cuesta un sistema a la medida?',
    a: 'Depende del alcance. Después del diagnóstico te entregamos una propuesta con el costo y las etapas definidas, para que sepas exactamente qué incluye antes de empezar.',
  },
  {
    q: '¿Cuánto tiempo toma desarrollarlo?',
    a: 'Varía según el proyecto. Trabajamos por etapas para que veas avances pronto y puedas usar partes del sistema mientras se completa el resto.',
  },
  {
    q: '¿Puedo seguir usando las herramientas que ya tengo?',
    a: 'En muchos casos sí. La integración es parte de lo que hacemos: revisamos qué conviene conservar, qué conectar y qué reemplazar.',
  },
  {
    q: '¿Necesito saber de tecnología para trabajar con ustedes?',
    a: 'No. Te explicamos cada decisión en lenguaje claro y nos encargamos de la parte técnica. Tú nos cuentas cómo funciona tu negocio.',
  },
  {
    q: '¿También dan consultoría?',
    a: 'Sí. Si necesitas orientación para elegir un sistema, revisar uno que ya tienes o planear cómo digitalizar tu operación, te asesoramos, aunque el desarrollo no lo hagamos nosotros.',
  },
  {
    q: '¿Qué pasa después de la entrega?',
    a: 'Capacitamos a tu equipo y te acompañamos con soporte y ajustes. Cuando tu operación cambie, el sistema puede crecer con ella.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="preguntas" className="section faq" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div className="faq-intro" data-reveal>
          <p className="eyebrow">Preguntas frecuentes</p>
          <h2 id="faq-title">Lo que suelen preguntarnos</h2>
          <p className="muted">¿Tienes otra duda? Escríbenos y te respondemos con gusto.</p>
          <a href="#contacto" className="text-link">
            Ir a contacto <Icon name="arrow" size={16} />
          </a>
        </div>

        <ul className="faq-list" data-reveal>
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    {f.q}
                    <span className="faq-icon" aria-hidden="true">
                      <Icon name="plus" size={18} />
                    </span>
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="faq-answer" inert={!isOpen}>
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
