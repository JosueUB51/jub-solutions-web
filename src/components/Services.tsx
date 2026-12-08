import { useEffect, useRef } from 'react'
import { Icon } from './Icon'

/* ---------- Mini ilustraciones (decorativas) ---------- */

function CodeVisual() {
  const lines = [
    [18, 34, 22],
    [8, 26, 40],
    [8, 14, 30, 12],
    [16, 44],
    [8, 22, 18],
    [24, 30],
    [8, 36, 16],
    [12, 20],
  ]
  return (
    <div className="v-code" aria-hidden="true">
      <div className="v-code-bar">
        <i />
        <i />
        <i />
        <span>sistema.tsx</span>
      </div>
      <div className="v-code-body">
        {lines.map((l, i) => (
          <div key={i} className="v-code-line" style={{ '--i': i } as React.CSSProperties}>
            <span className="v-ln">{i + 1}</span>
            {l.map((w, j) => (
              <span key={j} className={`v-tok v-tok-${(i + j) % 4}`} style={{ width: `${w}%` }} />
            ))}
          </div>
        ))}
        <span className="v-caret" />
      </div>
    </div>
  )
}

function WebVisual() {
  return (
    <div className="v-web" aria-hidden="true">
      <div className="v-web-bar">
        <i />
        <i />
        <i />
        <span />
      </div>
      <div className="v-web-body">
        <span className="v-web-hero" />
        <span className="v-web-line" />
        <span className="v-web-line short" />
        <div className="v-web-cards">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
}

function AppVisual() {
  return (
    <div className="v-app" aria-hidden="true">
      <div className="v-phone">
        <span className="v-notch" />
        <span className="v-app-head" />
        {[0, 1, 2].map((i) => (
          <span key={i} className="v-app-row" style={{ '--i': i } as React.CSSProperties}>
            <i />
            <b />
          </span>
        ))}
        <span className="v-app-btn" />
      </div>
    </div>
  )
}

function ServerVisual() {
  return (
    <div className="v-server" aria-hidden="true">
      {[0, 1, 2].map((r) => (
        <div key={r} className="v-rack">
          <span className="v-rack-leds">
            {[0, 1, 2, 3].map((l) => (
              <i key={l} style={{ '--i': r * 4 + l } as React.CSSProperties} />
            ))}
          </span>
          <span className="v-rack-slots">
            {Array.from({ length: 8 }, (_, k) => (
              <i key={k} />
            ))}
          </span>
          <span className="v-rack-bar">
            <i style={{ '--w': `${[72, 46, 88][r]}%` } as React.CSSProperties} />
          </span>
        </div>
      ))}
    </div>
  )
}

function AiVisual() {
  return (
    <div className="v-ai" aria-hidden="true">
      <div className="v-ai-msg v-ai-user">¿Qué pedidos están pendientes hoy?</div>
      <div className="v-ai-row">
        <span className="v-ai-avatar">
          <Icon name="sparkle" size={14} />
        </span>
        <div className="v-ai-msg v-ai-bot">
          <span className="v-ai-typing">
            <i />
            <i />
            <i />
          </span>
          <span className="v-ai-answer">Encontré 3 pendientes. Ya avisé al equipo de almacén.</span>
        </div>
      </div>
      <div className="v-ai-chips">
        <span>Resumir reporte</span>
        <span>Clasificar correos</span>
        <span>Responder clientes</span>
      </div>
    </div>
  )
}

/* ---------- Datos ---------- */

const featured = [
  {
    key: 'ai',
    icon: 'sparkle',
    title: 'Inteligencia artificial',
    text: 'Asistentes y automatización inteligente que trabajan con la información de tu negocio.',
    tags: ['Chatbots y asistentes', 'Análisis de documentos', 'Atención a clientes', 'Automatización con IA'],
    Visual: AiVisual,
  },
  {
    key: 'software',
    icon: 'code',
    title: 'Desarrollo de software',
    text: 'Sistemas hechos a la medida de cómo trabaja tu negocio.',
    tags: ['Sistemas web', 'Escritorio', 'Administración', 'Ventas e inventarios'],
    Visual: CodeVisual,
  },
  {
    key: 'web',
    icon: 'globe',
    title: 'Páginas web',
    text: 'Sitios rápidos, adaptables y listos para buscadores.',
    tags: [],
    Visual: WebVisual,
  },
  {
    key: 'apps',
    icon: 'mobile',
    title: 'Apps móviles',
    text: 'Android y iOS, conectadas a tus sistemas.',
    tags: [],
    Visual: AppVisual,
  },
  {
    key: 'server',
    icon: 'server',
    title: 'Servidores y nube',
    text: 'Infraestructura estable, segura y siempre en línea.',
    tags: ['Hosting', 'Dominios y correo', 'Respaldos', 'Monitoreo'],
    Visual: ServerVisual,
  },
] as const

const more = [
  { icon: 'automation', title: 'Automatización', text: 'Tareas repetitivas que se hacen solas' },
  { icon: 'integration', title: 'Integraciones y APIs', text: 'Tus herramientas, conectadas' },
  { icon: 'database', title: 'Bases de datos y reportes', text: 'Información clara para decidir' },
  { icon: 'search', title: 'Consultoría tecnológica', text: 'Asesoría para elegir y planear tu tecnología' },
  { icon: 'support', title: 'Soporte técnico', text: 'Mantenimiento y acompañamiento' },
] as const

export function Services() {
  const sectionRef = useRef<HTMLElement>(null)

  // Luz que sigue al cursor sobre las tarjetas + ligera inclinación 3D (solo con mouse)
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine) return
    const cards = Array.from(section.querySelectorAll<HTMLElement>('.glow-card'))
    let raf = 0
    let last: PointerEvent | null = null
    const paint = () => {
      raf = 0
      if (!last) return
      for (const c of cards) {
        const r = c.getBoundingClientRect()
        const x = last.clientX - r.left
        const y = last.clientY - r.top
        c.style.setProperty('--mx', `${x}px`)
        c.style.setProperty('--my', `${y}px`)
        if (!reduce && c.matches(':hover') && c.classList.contains('tilt')) {
          const rx = ((y / r.height) - 0.5) * -5
          const ry = ((x / r.width) - 0.5) * 5
          c.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
          c.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
        }
      }
    }
    const onMove = (e: PointerEvent) => {
      last = e
      if (!raf) raf = requestAnimationFrame(paint)
    }
    const onLeaveCard = (e: Event) => {
      const c = e.currentTarget as HTMLElement
      c.style.setProperty('--rx', '0deg')
      c.style.setProperty('--ry', '0deg')
    }
    section.addEventListener('pointermove', onMove)
    cards.forEach((c) => c.addEventListener('pointerleave', onLeaveCard))
    return () => {
      section.removeEventListener('pointermove', onMove)
      cards.forEach((c) => c.removeEventListener('pointerleave', onLeaveCard))
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section ref={sectionRef} id="servicios" className="section services" aria-labelledby="servicios-title">
      <div className="services-bg" aria-hidden="true">
        <span className="services-grid-lines" />
        <span className="services-orb services-orb-a" />
        <span className="services-orb services-orb-b" />
        <span className="services-scan" />
      </div>
      <div className="container">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow eyebrow-dark">Nuestros servicios</p>
            <h2 id="servicios-title">
              Todo lo que tu negocio necesita en <span className="shine">tecnología</span>
            </h2>
          </div>
          <p className="section-head-note services-note-text">
            Software, web, apps, infraestructura e inteligencia artificial con un mismo equipo.
          </p>
        </div>

        <ul className="bento">
          {featured.map(({ key, icon, title, text, tags, Visual }, i) => (
            <li
              key={key}
              className={`bento-card glow-card tilt bento-${key}`}
              data-reveal
              style={{ '--i': i } as React.CSSProperties}
            >
              {key === 'ai' && <span className="ai-ring" aria-hidden="true" />}
              <div className="bento-visual">
                <Visual />
              </div>
              <div className="bento-body">
                <span className="bento-icon">
                  <Icon name={icon} size={20} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
                {tags.length > 0 && (
                  <ul className="bento-tags">
                    {tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>

        <ul className="more-services">
          {more.map((m, i) => (
            <li key={m.title} className="more-card glow-card" data-reveal style={{ '--i': i } as React.CSSProperties}>
              <span className="more-icon">
                <Icon name={m.icon} size={22} />
              </span>
              <div>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
