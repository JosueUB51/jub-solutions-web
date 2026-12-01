import { useRef, useState } from 'react'
import { site, whatsappUrl } from '../config/site'
import { Icon } from './Icon'

type Fields = { nombre: string; negocio: string; correo: string; proyecto: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status = 'idle' | 'sending' | 'sent' | 'error' | 'unconfigured'

const empty: Fields = { nombre: '', negocio: '', correo: '', proyecto: '' }
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v: Fields): Errors {
  const e: Errors = {}
  if (v.nombre.trim().length < 2) e.nombre = 'Escribe tu nombre.'
  if (v.negocio.trim().length < 2) e.negocio = 'Escribe el nombre o giro de tu negocio.'
  if (!v.correo.trim()) e.correo = 'Escribe tu correo.'
  else if (!emailRe.test(v.correo.trim())) e.correo = 'Revisa el formato del correo, por ejemplo: nombre@negocio.com.'
  if (v.proyecto.trim().length < 20) e.proyecto = 'Cuéntanos un poco más del proceso (mínimo 20 caracteres).'
  return e
}

const labels: Record<keyof Fields, string> = {
  nombre: 'Nombre',
  negocio: 'Negocio',
  correo: 'Correo electrónico',
  proyecto: '¿Qué proceso quieres mejorar?',
}

export function ContactForm() {
  const [values, setValues] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)

  const update = (k: keyof Fields) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [k]: ev.target.value }
    setValues(next)
    if (touched[k]) setErrors((prev) => ({ ...prev, [k]: validate(next)[k] }))
    if (status === 'error' || status === 'unconfigured') setStatus('idle')
  }
  const blur = (k: keyof Fields) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors((prev) => ({ ...prev, [k]: validate(values)[k] }))
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ nombre: true, negocio: true, correo: true, proyecto: true })
    const first = (Object.keys(labels) as (keyof Fields)[]).find((k) => errs[k])
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    // Honeypot anti-spam
    const hp = formRef.current?.querySelector<HTMLInputElement>('[name="sitio"]')
    if (hp?.value) return

    if (!site.form.endpoint) {
      setStatus('unconfigured')
      requestAnimationFrame(() => statusRef.current?.focus())
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(site.form.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, _subject: `Nuevo proyecto: ${values.negocio}` }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      setValues(empty)
      setTouched({})
    } catch {
      setStatus('error')
    }
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  if (status === 'sent') {
    return (
      <div className="form-card form-success" ref={statusRef} tabIndex={-1} role="status">
        <span className="success-icon">
          <Icon name="check" size={28} />
        </span>
        <h3>¡Gracias! Recibimos tu mensaje</h3>
        <p>Te responderemos al correo que nos compartiste para agendar una primera plática.</p>
        <button type="button" className="btn btn-ghost" onClick={() => setStatus('idle')}>
          Enviar otro mensaje
        </button>
      </div>
    )
  }

  const field = (k: keyof Fields, opts: { type?: string; autoComplete?: string; textarea?: boolean; placeholder?: string }) => {
    const err = touched[k] ? errors[k] : undefined
    const id = `f-${k}`
    const common = {
      id,
      name: k,
      value: values[k],
      onChange: update(k),
      onBlur: blur(k),
      'aria-invalid': err ? true : undefined,
      'aria-describedby': err ? `${id}-err` : undefined,
      required: true,
      placeholder: opts.placeholder,
    }
    return (
      <div className={`field${err ? ' has-error' : ''}${opts.textarea ? ' field-full' : ''}`}>
        <label htmlFor={id}>{labels[k]}</label>
        {opts.textarea ? (
          <textarea rows={4} {...common} />
        ) : (
          <input type={opts.type ?? 'text'} autoComplete={opts.autoComplete} {...common} />
        )}
        {err && (
          <p className="field-error" id={`${id}-err`}>
            <Icon name="alert" size={15} />
            {err}
          </p>
        )}
      </div>
    )
  }

  return (
    <form ref={formRef} className="form-card" noValidate onSubmit={onSubmit} aria-label="Formulario de contacto">
      <div className="form-grid">
        {field('nombre', { autoComplete: 'name', placeholder: 'Tu nombre' })}
        {field('negocio', { autoComplete: 'organization', placeholder: 'Nombre o giro de tu negocio' })}
        <div className="field-full-wrap">{field('correo', { type: 'email', autoComplete: 'email', placeholder: 'nombre@negocio.com' })}</div>
        {field('proyecto', {
          textarea: true,
          placeholder: 'Ej. Capturamos los pedidos en Excel y después los pasamos a mano a otro sistema.',
        })}
      </div>

      <div className="hp" aria-hidden="true">
        <label htmlFor="f-sitio">Sitio web</label>
        <input id="f-sitio" name="sitio" tabIndex={-1} autoComplete="off" />
      </div>

      {(status === 'unconfigured' || status === 'error') && (
        <div className="form-notice" ref={statusRef} tabIndex={-1} role="alert">
          <Icon name="alert" size={18} />
          <div>
            {status === 'unconfigured' ? (
              <p>
                <strong>El envío en línea todavía no está disponible.</strong> Tu mensaje no se ha enviado.
              </p>
            ) : (
              <p>
                <strong>No pudimos enviar tu mensaje.</strong> Revisa tu conexión e inténtalo de nuevo.
              </p>
            )}
            {(whatsappUrl || site.contact.email) && (
              <p className="form-notice-alt">
                También puedes escribirnos
                {whatsappUrl && (
                  <>
                    {' '}
                    por{' '}
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      WhatsApp
                    </a>
                  </>
                )}
                {whatsappUrl && site.contact.email && ' o'}
                {site.contact.email && (
                  <>
                    {' '}
                    a{' '}
                    <a
                      href={`mailto:${site.contact.email}?subject=${encodeURIComponent('Proyecto: ' + values.negocio)}&body=${encodeURIComponent(values.proyecto)}`}
                    >
                      {site.contact.email}
                    </a>
                  </>
                )}
                .
              </p>
            )}
          </div>
        </div>
      )}

      <div className="form-footer">
        <button type="submit" className="btn btn-primary" disabled={status === 'sending'} aria-busy={status === 'sending'}>
          {status === 'sending' ? (
            <>
              <span className="spinner" aria-hidden="true" /> Enviando…
            </>
          ) : (
            <>
              Enviar mensaje <Icon name="arrow" size={18} />
            </>
          )}
        </button>
        <p className="form-hint">Todos los campos son obligatorios.</p>
      </div>
    </form>
  )
}
