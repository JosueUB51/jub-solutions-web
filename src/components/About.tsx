import { Icon } from './Icon'

const values = [
  {
    icon: 'ear',
    title: 'Escuchamos primero',
    text: 'Antes de proponer tecnología, entendemos cómo trabaja tu equipo y qué necesita resolver.',
  },
  {
    icon: 'layers',
    title: 'Claridad en cada etapa',
    text: 'Alcance, tiempos y costos por escrito. Sabes qué se construye, cuándo y por qué.',
  },
  {
    icon: 'shield',
    title: 'Soluciones que perduran',
    text: 'Construimos con tecnología actual, ordenada y documentada, pensada para crecer contigo.',
  },
  {
    icon: 'handshake',
    title: 'Cerca de ti',
    text: 'Trato directo con quien desarrolla tu sistema, sin intermediarios ni respuestas automáticas.',
  },
] as const

export function About() {
  return (
    <section id="nosotros" className="section about" aria-labelledby="nosotros-title">
      <div className="container">
        <div className="about-grid">
          <div className="about-lead" data-reveal>
            <p className="eyebrow">Quiénes somos</p>
            <h2 id="nosotros-title">
              Un equipo que primero entiende tu negocio <span className="soft">y después escribe código.</span>
            </h2>
          </div>
          <div className="about-text" data-reveal>
            <p>
              JUB Solutions es una empresa de desarrollo de software. Creemos que la tecnología debe adaptarse
              a la forma en que trabaja cada organización, no al revés.
            </p>
            <p>
              Unimos el análisis de procesos con el desarrollo de software para crear herramientas que tu equipo usa
              todos los días: sistemas que ahorran pasos, ordenan la información y dejan más tiempo para lo importante.
            </p>
          </div>
        </div>

        <ul className="values" data-reveal-group>
          {values.map((v, i) => (
            <li key={v.title} className="value" data-reveal style={{ '--i': i } as React.CSSProperties}>
              <span className="value-icon">
                <Icon name={v.icon} size={22} />
              </span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
