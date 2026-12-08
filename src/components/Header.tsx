import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../config/site'
import { Icon } from './Icon'
import { Logo } from './Logo'

/**
 * Cabecera fija. Arriba se funde con la sección principal (fondo grafito);
 * al hacer scroll cambia a fondo claro con el logo original.
 */
export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [showCta, setShowCta] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // El botón del menú solo aparece cuando el botón principal de la portada ya no se ve
  useEffect(() => {
    const target = document.querySelector('.hero-actions')
    if (!target) {
      setShowCta(true)
      return
    }
    const io = new IntersectionObserver(([e]) => setShowCta(!e.isIntersecting), {
      rootMargin: '-80px 0px 0px 0px',
    })
    io.observe(target)
    return () => io.disconnect()
  }, [])

  // Resalta la sección visible en la navegación
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onResize = () => window.innerWidth > 920 && setOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    panelRef.current?.querySelector<HTMLAnchorElement>('a')?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const light = scrolled || open

  // Colores del navegador (barra de estado / zona de rebote) según el estado del menú
  useEffect(() => {
    const color = light ? '#ffffff' : '#17191d'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
    document.documentElement.classList.toggle('at-top', !light)
  }, [light])

  return (
    <header className={`site-header ${light ? 'is-light' : 'is-dark'}${open ? ' is-open' : ''}`}>
      <div className="container header-inner">
        <a href="#inicio" className="header-logo" aria-label="JUB Solutions, ir al inicio">
          <span className="logo-swap">
            <Logo width={224} eager variant="light" decorative />
            <Logo width={224} eager decorative />
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Principal">
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} aria-current={active === l.href.slice(1) ? 'true' : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contacto"
          className={`btn btn-sm header-cta${showCta ? '' : ' is-hidden'}`}
          aria-hidden={showCta ? undefined : true}
          tabIndex={showCta ? undefined : -1}
        >
          Solicitar propuesta
          <Icon name="arrow" size={16} />
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>

      <div id="menu-movil" ref={panelRef} className="nav-mobile" hidden={!open}>
        <nav aria-label="Menú móvil" className="container">
          <ul>
            {navLinks.map((l, i) => (
              <li key={l.href} style={{ '--i': i } as React.CSSProperties}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                  <Icon name="arrow" size={18} />
                </a>
              </li>
            ))}
          </ul>
          <a href="#contacto" className="btn btn-primary btn-block" onClick={() => setOpen(false)}>
            Solicitar propuesta
          </a>
        </nav>
      </div>
    </header>
  )
}
