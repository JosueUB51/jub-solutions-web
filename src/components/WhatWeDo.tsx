import { Icon } from './Icon'

const shifts = [
  { from: 'Hojas de cálculo dispersas', to: 'Un sistema con toda la información en un solo lugar' },
  { from: 'Capturar los mismos datos dos veces', to: 'Datos que se registran una vez y se comparten' },
  { from: 'Seguimiento por mensajes y llamadas', to: 'Avisos y estados que se actualizan solos' },
  { from: 'Reportes armados a mano', to: 'Reportes al día, cuando los necesitas' },
  { from: 'Herramientas que no se comunican', to: 'Sistemas conectados entre sí' },
]

export function WhatWeDo() {
  return (
    <section id="que-hacemos" className="section what" aria-labelledby="que-hacemos-title">
      <div className="container what-grid">
        <div className="what-intro" data-reveal>
          <p className="eyebrow eyebrow-dark">Qué hacemos</p>
          <h2 id="que-hacemos-title">Convertimos tareas manuales en procesos que funcionan solos</h2>
          <p className="what-lead">
            Identificamos dónde se pierde tiempo en tu operación, como capturas repetidas, seguimientos manuales o
            información aislada, y construimos el software que lo resuelve.
          </p>
          <a href="#contacto" className="btn btn-light">
            Cuéntanos tu caso
            <Icon name="arrow" size={18} />
          </a>
        </div>

        <ol className="shifts" aria-label="De la forma manual a la forma automatizada">
          <li className="shift shift-head" aria-hidden="true">
            <span>Hoy</span>
            <span />
            <span>Con tu sistema</span>
          </li>
          {shifts.map((s, i) => (
            <li key={s.from} className="shift" data-reveal style={{ '--i': i } as React.CSSProperties}>
              <span className="shift-from">{s.from}</span>
              <span className="shift-arrow" aria-hidden="true">
                <span className="shift-line" />
                <Icon name="arrow" size={16} />
              </span>
              <span className="visually-hidden">pasa a</span>
              <span className="shift-to">{s.to}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
