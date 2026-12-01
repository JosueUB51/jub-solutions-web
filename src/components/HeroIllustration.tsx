import { useEffect, useState } from 'react'
import { Icon } from './Icon'

/**
 * Ilustración principal: procesos del negocio conectados a un núcleo (JUB)
 * mediante pistas tipo circuito por las que viajan paquetes de datos.
 * Incluye una consola con eventos simulados (decorativa).
 */

type IconName = Parameters<typeof Icon>[0]['name']

const C = { x: 260, y: 230 } // centro del núcleo

const nodes: { label: string; icon: IconName; x: number; y: number; path: string }[] = [
  { label: 'Ventas', icon: 'cart', x: 62, y: 78, path: 'M118 78 H160 V167 L200 207 H216' },
  { label: 'Pagos', icon: 'card', x: 458, y: 78, path: 'M402 78 H360 V167 L320 207 H304' },
  { label: 'Clientes', icon: 'users', x: 62, y: 230, path: 'M118 230 H216' },
  { label: 'Accesos', icon: 'key', x: 458, y: 230, path: 'M402 230 H304' },
  { label: 'Inventario', icon: 'box', x: 62, y: 382, path: 'M118 382 H160 V293 L200 253 H216' },
  { label: 'Reportes', icon: 'chart', x: 458, y: 382, path: 'M402 382 H360 V293 L320 253 H304' },
]

const hex = (r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2
    return `${(C.x + r * Math.cos(a)).toFixed(1)},${(C.y + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')

export function HeroIllustration() {
  return (
    <svg
      className="hero-illustration"
      viewBox="0 0 520 460"
      role="img"
      aria-label="Ilustración: ventas, pagos, clientes, accesos, inventario y reportes conectados a un mismo sistema"
    >
      <defs>
        <radialGradient id="hi-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#a9bddf" stopOpacity="0.35" />
          <stop offset="60%" stopColor="#4a6085" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#4a6085" stopOpacity="0" />
        </radialGradient>
        <pattern id="hi-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="currentColor" strokeOpacity="0.05" />
        </pattern>
        <radialGradient id="hi-fade" cx="50%" cy="50%" r="55%">
          <stop offset="40%" stopColor="#fff" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="hi-mask">
          <rect width="520" height="460" fill="url(#hi-fade)" />
        </mask>
      </defs>

      {/* Fondo de retícula */}
      <rect width="520" height="460" fill="url(#hi-grid)" mask="url(#hi-mask)" />

      {/* Pistas decorativas secundarias */}
      <g className="hi-stub">
        <path d="M260 184 V118 H300 V92" />
        <circle cx="300" cy="88" r="3" />
        <path d="M240 196 V150 H210 V126" />
        <circle cx="210" cy="122" r="2.5" />
      </g>
      {/* Conexión del núcleo a la consola */}
      <path d="M260 276 V360" className="hi-trace" />
      <path d="M260 276 V360" className="hi-packet hi-d2" pathLength={100} />

      {/* Pistas principales + paquetes de datos */}
      {nodes.map((n, i) => (
        <g key={n.label}>
          <path d={n.path} className="hi-trace" />
          <path d={n.path} className={`hi-packet hi-d${i}`} pathLength={100} />
          <path d={n.path} className={`hi-packet hi-packet-b hi-d${(i + 3) % 6}`} pathLength={100} />
        </g>
      ))}

      {/* Núcleo */}
      <circle cx={C.x} cy={C.y} r="110" fill="url(#hi-glow)" className="hi-halo" />
      <circle cx={C.x} cy={C.y} r="96" className="hi-ring-ticks" />
      <circle cx={C.x} cy={C.y} r="74" className="hi-ring" />
      <circle cx={C.x} cy={C.y} r="74" className="hi-sweep" pathLength={100} />
      <polygon points={hex(58)} className="hi-hex-outer" />
      <polygon points={hex(46)} className="hi-core" />
      <polygon points={hex(46)} className="hi-core-pulse" />
      <text x={C.x} y={C.y + 6} textAnchor="middle" className="hi-core-text">
        JUB
      </text>

      {/* Módulos */}
      {nodes.map((n, i) => (
        <g key={n.label} transform={`translate(${n.x - 56} ${n.y - 21})`}>
          <g className={`hi-chip hi-d${i}`}>
            <rect width="112" height="42" rx="12" className="hi-chip-bg" />
            <rect width="112" height="42" rx="12" className="hi-chip-glow" />
            <g transform="translate(11 11)" className="hi-chip-icon">
              <Icon name={n.icon} size={20} />
            </g>
            <text x="40" y="26" className="hi-label">
              {n.label}
            </text>
            <circle cx="101" cy="11" r="2.5" className="hi-led" />
          </g>
        </g>
      ))}
    </svg>
  )
}

/* ---------- Consola de eventos (decorativa) ---------- */

const events = [
  ['venta', 'inventario actualizado'],
  ['pago recibido', 'conciliado'],
  ['cliente nuevo', 'expediente'],
  ['acceso validado', 'bitácora'],
  ['pedido enviado', 'aviso'],
  ['cierre del día', 'reporte'],
  ['respaldo', 'completado'],
]

export function HeroConsole() {
  const [tick, setTick] = useState(3)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setTick((t) => t + 1), 2400)
    return () => window.clearInterval(id)
  }, [])

  const lines = [tick - 2, tick - 1, tick].map((n) => ({ n, ev: events[n % events.length] }))

  return (
    <div className="hero-console" aria-hidden="true">
      <div className="console-bar">
        <span className="console-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="console-title">jub · procesos</span>
        <span className="console-live">
          <span className="live-dot" /> activo
        </span>
      </div>
      <ul className="console-lines">
        {lines.map(({ n, ev }, i) => (
          <li key={n} className={i === 2 ? 'is-new' : ''}>
            <span className="c-ok">✓</span>
            <span className="c-from">{ev[0]}</span>
            <span className="c-arrow">→</span>
            <span className="c-to">{ev[1]}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function HeroStatus() {
  return (
    <div className="hero-status" aria-hidden="true">
      <span className="status-label">Sistemas conectados</span>
      <span className="status-dots">
        {nodes.map((n, i) => (
          <i key={n.label} className={`hi-d${i}`} />
        ))}
      </span>
    </div>
  )
}
