const base = import.meta.env.BASE_URL

/** Logo optimizado (WebP con respaldo PNG). Proporción 1661×470.
 *  variant="light": versión clara para fondos oscuros.
 *  variant="mark": sin subtítulo (pie de página). */
export function Logo({
  width = 172,
  eager = false,
  variant = 'default',
  decorative = false,
}: {
  width?: number
  eager?: boolean
  variant?: 'default' | 'light' | 'mark'
  decorative?: boolean
}) {
  const height = Math.round((width * 470) / 1661)
  const name = variant === 'light' ? 'logo-jub-light' : variant === 'mark' ? 'logo-jub-mark' : 'logo-jub'
  return (
    <picture className={`logo logo-${variant}`}>
      <source
        type="image/webp"
        srcSet={`${base}images/${name}-320.webp 320w, ${base}images/${name}-640.webp 640w`}
        sizes={`${width}px`}
      />
      <img
        src={`${base}images/${name}-320.png`}
        srcSet={`${base}images/${name}-320.png 320w, ${base}images/${name}-640.png 640w`}
        sizes={`${width}px`}
        width={width}
        height={height}
        alt={decorative ? '' : 'JUB Solutions · Desarrollo de Software'}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="logo-img"
      />
    </picture>
  )
}
