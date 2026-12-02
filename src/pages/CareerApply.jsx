import { useId, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Briefcase, CheckCircle, FileUp, Send } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import PageHero from '../components/PageHero'
import { Control, DemoNotice, EMAIL_RE, Field, SuccessPanel } from '../components/FormFields'
import { Container } from '../components/ui'
import { JOBS } from '../data/site'
import { track } from '../utils/tracking'

const POSITIONS = JOBS.map((j) => j.title)
const MAX_MB = 5
const OK_EXT = ['pdf', 'doc', 'docx']

const blank = (position) => ({
  position,
  fullName: '',
  email: '',
  phone: '',
  experience: '',
  working: 'No',
  company: '',
  currentSalary: '',
  expectedSalary: '',
  notice: '',
  message: '',
})

const CareerApply = () => {
  const location = useLocation()
  const initial = POSITIONS.includes(location.state?.role) ? location.state.role : ''
  const [values, setValues] = useState(() => blank(initial))
  const [file, setFile] = useState(null)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const fileId = useId()

  const set = (name) => (e) => {
    setValues((v) => ({ ...v, [name]: e.target.value }))
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }))
  }

  const onFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) {
      setFile(null)
      return
    }
    const ext = f.name.split('.').pop().toLowerCase()
    if (!OK_EXT.includes(ext)) {
      setFile(null)
      setErrors((x) => ({ ...x, resume: 'Allowed types: PDF, DOC, DOCX' }))
    } else if (f.size > MAX_MB * 1024 * 1024) {
      setFile(null)
      setErrors((x) => ({ ...x, resume: `Max file size is ${MAX_MB}MB` }))
    } else {
      setFile(f)
      setErrors((x) => ({ ...x, resume: undefined }))
    }
  }

  const validate = () => {
    const e = {}
    if (!values.position) e.position = 'Please select a position'
    if (!values.fullName.trim()) e.fullName = 'Full name is required'
    if (!values.email.trim()) e.email = 'Email is required'
    else if (!EMAIL_RE.test(values.email.trim())) e.email = 'Enter a valid email'
    if (!values.phone.trim()) e.phone = 'Phone is required'
    else if (!/^[+\d][\d\s()-]{5,}$/.test(values.phone.trim())) e.phone = 'Enter a valid phone number'
    if (!values.experience.trim()) e.experience = 'Total experience is required'
    else if (Number.isNaN(Number(values.experience)) || Number(values.experience) < 0) e.experience = 'Enter a valid number'
    if (values.working === 'Yes' && !values.company.trim()) e.company = 'Company name is required'
    if (!values.currentSalary.trim()) e.currentSalary = 'Current salary is required'
    else if (Number.isNaN(Number(values.currentSalary))) e.currentSalary = 'Enter a valid amount'
    if (!values.expectedSalary.trim()) e.expectedSalary = 'Expected salary is required'
    else if (Number.isNaN(Number(values.expectedSalary))) e.expectedSalary = 'Enter a valid amount'
    if (!file) e.resume = errors.resume || 'Resume is required'
    return e
  }

  const onSubmit = (ev) => {
    ev.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0]
      document.querySelector(`[name="${first}"]`)?.focus()
      return
    }
    // Event name and role only: no personal data is kept.
    track('career_apply_demo_submit', { role: values.position })
    setDone(true)
  }

  return (
    <>
      <PageHero eyebrow="Full Application" title="Apply for a" accentWord="Position">
        Fill in all required fields and upload your resume.
      </PageHero>

      <section className="pb-20 sm:pb-28">
        <Container className="max-w-4xl">
          <AnimatedSection>
            {done ? (
              <SuccessPanel
                title="Application is ready"
                onReset={() => {
                  setValues(blank(''))
                  setFile(null)
                  setErrors({})
                  setDone(false)
                }}
              />
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-3xl border border-line bg-surface shadow-card p-5 sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Control as="select" name="position" label="Position" emptyLabel="Select a position" required options={POSITIONS} value={values.position} onChange={set('position')} error={errors.position} />
                  <Control name="experience" type="number" min="0" step="0.1" label="Total Experience (years)" required placeholder="e.g., 4.5" value={values.experience} onChange={set('experience')} error={errors.experience} />
                  <Control name="fullName" label="Full Name" required placeholder="Your full name" value={values.fullName} onChange={set('fullName')} error={errors.fullName} autoComplete="name" />
                  <Control name="email" type="email" label="Email" required placeholder="you@example.com" value={values.email} onChange={set('email')} error={errors.email} autoComplete="email" />
                  <Control name="phone" type="tel" label="Phone" required placeholder="Your phone number" value={values.phone} onChange={set('phone')} error={errors.phone} autoComplete="tel" />
                  <Control as="select" name="working" label="Currently Working?" required options={['No', 'Yes']} emptyLabel="Select" value={values.working} onChange={set('working')} />
                </div>
                {values.working === 'Yes' && (
                  <Control name="company" label="Current Company" required placeholder="Company name" value={values.company} onChange={set('company')} error={errors.company} />
                )}
                <div className="grid gap-5 sm:grid-cols-3">
                  <Control name="currentSalary" type="number" min="0" step="0.01" label="Current Salary (CTC)" required placeholder="e.g., 8.5" value={values.currentSalary} onChange={set('currentSalary')} error={errors.currentSalary} />
                  <Control name="expectedSalary" type="number" min="0" step="0.01" label="Expected Salary (CTC)" required placeholder="e.g., 12" value={values.expectedSalary} onChange={set('expectedSalary')} error={errors.expectedSalary} />
                  <Control name="notice" label="Notice Period" placeholder="e.g., 30 days" value={values.notice} onChange={set('notice')} />
                </div>

                <Field label={`Resume (PDF/DOC/DOCX, max ${MAX_MB}MB)`} required error={errors.resume} htmlFor={fileId}>
                  <label
                    htmlFor={fileId}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-line-strong bg-surface px-4 py-4 text-sm text-body transition hover:border-coral/60 hover:text-coral-deep"
                  >
                    <FileUp className="h-5 w-5 flex-none text-coral-deep" aria-hidden="true" />
                    <span className="truncate">{file ? file.name : 'Drag & drop or choose file'}</span>
                  </label>
                  <input id={fileId} name="resume" type="file" accept=".pdf,.doc,.docx" onChange={onFile} className="sr-only" />
                </Field>

                <Control as="textarea" name="message" label="Cover Letter / Message" placeholder="Tell us about your relevant experience and results." value={values.message} onChange={set('message')} />

                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Link to="/career/career-openings" className="btn btn-ghost">
                    Cancel
                  </Link>
                  <button type="submit" className="btn btn-primary">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Submit Application
                  </button>
                </div>
                <p className="flex items-center gap-2 text-xs text-muted">
                  <Briefcase className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
                  We only use your data for recruitment and do not share it externally.
                </p>
                <p className="flex items-center gap-2 text-xs text-amber-deep">
                  <CheckCircle className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
                  Tip: Attach a portfolio or case studies with quantified results for faster review.
                </p>
                <DemoNotice />
              </form>
            )}
          </AnimatedSection>
        </Container>
      </section>
    </>
  )
}

export default CareerApply
