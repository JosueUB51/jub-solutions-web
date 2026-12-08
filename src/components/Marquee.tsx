const items = [
  'Inteligencia artificial',
  'Desarrollo de software',
  'Páginas web',
  'Apps móviles',
  'Servidores y nube',
  'Automatización',
  'Integraciones y APIs',
  'Bases de datos',
  'Consultoría tecnológica',
  'Soporte técnico',
]

/** Banda con desplazamiento continuo de capacidades. */
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t}>
          <span className="marquee-dot" aria-hidden="true" />
          {t}
        </li>
      ))}
    </ul>
  )
  return (
    <div className="marquee" role="region" aria-label="Lo que hacemos">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
