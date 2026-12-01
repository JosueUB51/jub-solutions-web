import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'

const steps = [
  {
    short: 'Diagnóstico',
    title: 'Entendemos tu operación',
    text: 'Conversamos con tu equipo, revisamos cómo se hace hoy el trabajo y ubicamos dónde se pierde tiempo o se duplica información.',
    deliverables: ['Mapa del proceso actual', 'Puntos de mejora priorizados'],
  },
  {
    short: 'Propuesta',
    title: 'Definimos la solución',
    text: 'Te presentamos por escrito el alcance, las etapas, los tiempos y el costo antes de empezar. Sin letras chiquitas.',
    deliverables: ['Alcance y etapas', 'Calendario de entregas'],
  },
  {
    short: 'Diseño y desarrollo',
    title: 'Construimos por entregas',
    text: 'Diseñamos las pantallas contigo, las validamos y desarrollamos por etapas que puedes probar desde las primeras semanas.',
    deliverables: ['Prototipo navegable', 'Avances para revisar'],
  },
  {
    short: 'Implementación',
    title: 'Ponemos todo en marcha',
    text: 'Instalamos, migramos la información necesaria y capacitamos a tu personal para que lo use con confianza desde el primer día.',
    deliverables: ['Sistema en operación', 'Capacitación', 'Guía de uso'],
  },
  {
    short: 'Seguimiento',
    title: 'Te acompañamos después',
    text: 'Atendemos ajustes, damos mantenimiento y evolucionamos la solución conforme cambian las necesidades de tu negocio.',
    deliverables: ['Soporte y ajustes', 'Mejoras por etapas'],
  },
]

const principles = [
  { title: 'Entregas por etapas', text: 'Ves avances reales de forma periódica, no solo al final.' },
  { title: 'Comunicación constante', text: 'Un canal directo y reuniones breves de revisión.' },
  { title: 'Tu información, cuidada', text: 'Accesos por usuario y respaldos como parte del diseño.' },
]

export function HowWeWork() {
  const listRef = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  const [progress, setProgress] = useState(0)

  // La línea se llena y las etapas se activan conforme se hace scroll
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    let raf = 0
    const update = () => {
      raf = 0
      const items = Array.from(list.querySelectorAll<HTMLElement>('.timeline-step'))
      const mid = window.innerHeight * 0.55
      const first = items[0].getBoundingClientRect()
      const last = items[items.length - 1].getBoundingClientRect()
      const start = first.top + 20
      const end = last.top + 20
      const p = Math.min(1, Math.max(0, (mid - start) / Math.max(1, end - start)))
      setProgress(p)
      let idx = 0
      items.forEach((el, i) => {
        if (el.getBoundingClientRect().top + 20 <= mid) idx = i
      })
      setActive(idx)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="como-trabajamos" className="section how" aria-labelledby="proceso-title">
      <div className="container how-grid">
        <div className="how-intro" data-reveal>
          <p className="eyebrow">Cómo lo hacemos</p>
          <h2 id="proceso-title">Un proceso claro, de la primera plática al seguimiento</h2>
          <p className="muted how-note">Cinco etapas con entregables concretos, para que siempre sepas en qué punto va tu proyecto.</p>

          <ul className="principles">
            {principles.map((p) => (
              <li key={p.title}>
                <span className="principle-check" aria-hidden="true">
                  <Icon name="check" size={14} />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="timeline" style={{ '--progress': progress } as React.CSSProperties}>
          <span className="timeline-track" aria-hidden="true">
            <span />
          </span>
          <ol ref={listRef} className="timeline-list">
          {steps.map((s, i) => (
            <li
              key={s.short}
              className={`timeline-step${i <= active ? ' is-active' : ''}${i === active ? ' is-current' : ''}`}
            >
              <span className="timeline-marker" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="timeline-card">
                <p className="timeline-kicker">
                  <span className="visually-hidden">Etapa {i + 1}: </span>
                  {s.short}
                </p>
                <h3>{s.title}</h3>
                <p className="timeline-text">{s.text}</p>
                <ul className="timeline-deliverables" aria-label="Entregables">
                  {s.deliverables.map((d) => (
                    <li key={d}>
                      <Icon name="check" size={14} />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
