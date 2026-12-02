import { motion, useReducedMotion } from 'framer-motion'

// Scroll-reveal wrapper. Only vertical/scale motion is used so nothing can cause horizontal overflow.
const AnimatedSection = ({ children, className = '', delay = 0, distance = 28, duration = 0.6, as = 'div' }) => {
  const reduce = useReducedMotion()
  const Tag = motion[as] || motion.div

  if (reduce) {
    const Plain = as
    return <Plain className={className}>{children}</Plain>
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -40px 0px' }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}

export default AnimatedSection
