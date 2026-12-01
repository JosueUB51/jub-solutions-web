import { Fragment } from 'react'
import { HeroConsole, HeroIllustration, HeroStatus } from './HeroIllustration'
import { Icon } from './Icon'

const title = 'Software a la medida de cómo opera tu negocio'

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow eyebrow-dark hero-in" style={{ '--d': '0.05s' } as React.CSSProperties}>
            Consultora tecnológica
          </p>
          <h1 id="hero-title" aria-label={title}>
            {title.split(' ').map((w, i) => (
              <Fragment key={i}>
                <span className="word" aria-hidden="true">
                  <span style={{ '--d': `${0.12 + i * 0.05}s` } as React.CSSProperties}>{w}</span>
                </span>{' '}
              </Fragment>
            ))}
          </h1>
          <p className="hero-lead hero-in" style={{ '--d': '0.55s' } as React.CSSProperties}>
            Desarrollamos sistemas, automatizamos tareas e integramos tus herramientas para que tu equipo dedique menos
            tiempo a capturar datos y dar seguimiento.
          </p>
          <div className="hero-actions hero-in" style={{ '--d': '0.68s' } as React.CSSProperties}>
            <a href="#contacto" className="btn btn-light">
              Hablemos de tu proyecto
              <Icon name="arrow" size={18} />
            </a>
            <a href="#servicios" className="link-secondary">
              Ver servicios
              <Icon name="arrowDown" size={16} />
            </a>
          </div>
        </div>

        <div className="hero-visual hero-in hero-in-scale" style={{ '--d': '0.3s' } as React.CSSProperties}>
          <div className="hero-visual-inner">
            <HeroIllustration />
            <HeroStatus />
            <HeroConsole />
          </div>
        </div>
      </div>

      <a href="#nosotros" className="scroll-cue" aria-label="Bajar a Quiénes somos">
        <span className="scroll-cue-line" aria-hidden="true" />
        Conoce más
      </a>
    </section>
  )
}
