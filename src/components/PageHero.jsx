import { motion, useReducedMotion } from 'framer-motion'
import { Container } from './ui'

// Shared hero for inner pages: grid backdrop, coral and amber glows and an animated entrance.
const PageHero = ({ eyebrow, title, accentWord, titleEnd, children, actions, align = 'left' }) => {
  const reduce = useReducedMotion()
  const item = (i) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] } }

  return (
    <section className="relative isolate overflow-hidden pb-14 pt-36 sm:pb-20 sm:pt-44">
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div className="absolute -left-32 -top-24 -z-10 h-[420px] w-[420px] rounded-full bg-coral/15 blur-[120px]" aria-hidden="true" />
      <div className="absolute -right-24 top-10 -z-10 h-[360px] w-[360px] rounded-full bg-amber/15 blur-[120px]" aria-hidden="true" />
      <Container className={align === 'center' ? 'text-center' : ''}>
        {eyebrow && (
          <motion.p {...item(0)} className="eyebrow mb-5">
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          {...item(1)}
          className={`font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-strong sm:text-6xl lg:text-7xl ${align === 'center' ? 'mx-auto' : ''} max-w-4xl`}
        >
          {title} {accentWord && <span className="text-gradient">{accentWord}</span>}
          {titleEnd && ` ${titleEnd}`}
        </motion.h1>
        {children && (
          <motion.p {...item(2)} className={`mt-6 max-w-2xl text-base leading-relaxed text-body sm:text-lg ${align === 'center' ? 'mx-auto' : ''}`}>
            {children}
          </motion.p>
        )}
        {actions && (
          <motion.div {...item(3)} className={`mt-8 flex flex-wrap gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
            {actions}
          </motion.div>
        )}
      </Container>
    </section>
  )
}

export default PageHero
