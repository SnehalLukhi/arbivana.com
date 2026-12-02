import { motion, useReducedMotion } from 'framer-motion'
import { Container, Button } from '../components/ui'

const NotFound = ({ title = 'Page Not Found', message, backTo = { to: '/service', label: 'Browse services' } }) => {
  const reduce = useReducedMotion()
  return (
    <section className="relative isolate flex min-h-[80vh] items-center overflow-hidden pb-20 pt-40">
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div className="absolute left-1/2 top-1/3 -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-gradient-to-br from-rose/20 to-coral/10 blur-[130px]" aria-hidden="true" />
      <Container className="text-center">
        <motion.p
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="font-display text-[7rem] font-extrabold leading-none tracking-tighter text-gradient-soft sm:text-[11rem]"
        >
          404
        </motion.p>
        <h1 className="mt-4 font-display text-3xl font-bold text-strong sm:text-4xl">{title}</h1>
        {message && <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-body">{message}</p>}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/" arrow>
            Back to home
          </Button>
          <Button to={backTo.to} variant="ghost">
            {backTo.label}
          </Button>
        </div>
      </Container>
    </section>
  )
}

export default NotFound
