import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export const Container = ({ className = '', children }) => (
  <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>
)

export const SectionHeading = ({ eyebrow, title, children, align = 'left', className = '' }) => (
  <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''} ${className}`}>
    {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
    <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-strong sm:text-4xl md:text-5xl">
      {title}
    </h2>
    {children && <p className="mt-5 text-base leading-relaxed text-body sm:text-lg">{children}</p>}
  </div>
)

// Card with a cursor-following glow. `to` makes the whole card a router link.
export const GlowCard = ({ to, accent = 'coral', className = '', children, as: Tag = 'div', ...rest }) => {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  const cls = `glow-card group accent-${accent} ${className}`
  if (to) {
    return (
      <Link to={to} onPointerMove={onMove} className={`${cls} block`} {...rest}>
        {children}
      </Link>
    )
  }
  return (
    <Tag onPointerMove={onMove} className={cls} {...rest}>
      {children}
    </Tag>
  )
}

export const Button = ({ to, href, variant = 'primary', arrow = false, className = '', children, ...rest }) => {
  const cls = `btn ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'} ${className}`
  const content = (
    <>
      {children}
      {arrow && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
    </>
  )
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  )
}

export const IconBadge = ({ icon: Icon, accent = 'coral', size = 'md' }) => {
  const colour = { coral: 'text-coral-deep bg-coral-tint border-coral/30', amber: 'text-amber-deep bg-amber-tint border-amber/40' }[accent] || 'text-coral-deep bg-coral-tint border-coral/30'
  const dims = size === 'lg' ? 'h-14 w-14' : 'h-11 w-11'
  return (
    <span className={`inline-flex ${dims} items-center justify-center rounded-2xl border ${colour}`}>
      <Icon className={size === 'lg' ? 'h-7 w-7' : 'h-5 w-5'} aria-hidden="true" />
    </span>
  )
}

// Remote photo with a graceful fallback tile (initial on a coral-to-amber wash) if it cannot load.
export const Photo = ({ src, alt, className = '', imgClassName = '', initial, width, height }) => {
  const [failed, setFailed] = useState(false)
  const letter = (initial || alt || '?').trim().charAt(0).toUpperCase()
  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-coral/30 via-surface-sunk to-amber/25 font-display text-4xl font-extrabold text-strong ${className}`}
      >
        {letter}
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} ${imgClassName}`}
    />
  )
}
