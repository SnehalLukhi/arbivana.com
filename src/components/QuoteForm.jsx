import { useState } from 'react'
import { Send } from 'lucide-react'
import { Control, ChipGroup, DemoNotice, EMAIL_RE, SuccessPanel } from './FormFields'
import { track } from '../utils/tracking'

const URL_RE = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i

// Config-driven quote form used by the general and the three service-specific quote pages.
// fields: [{ name, label, as, type, options, required, placeholder, hint, full, kind: 'email'|'url' }]
// chips: { name, label, options }
const QuoteForm = ({ formId, fields, chips, submitLabel = 'Request quote', successTitle = 'Quote request ready', note, bare = false }) => {
  const empty = () => ({ ...Object.fromEntries(fields.map((f) => [f.name, ''])), ...(chips ? { [chips.name]: [] } : {}) })
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const setField = (name, v) => {
    setValues((s) => ({ ...s, [name]: v }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
  }

  const toggleChip = (opt) => {
    const cur = values[chips.name]
    setField(chips.name, cur.includes(opt) ? cur.filter((x) => x !== opt) : [...cur, opt])
  }

  const validate = () => {
    const next = {}
    fields.forEach((f) => {
      const v = String(values[f.name] || '').trim()
      if (f.required && !v) next[f.name] = `${f.label} is required`
      else if (v && f.kind === 'email' && !EMAIL_RE.test(v)) next[f.name] = 'Enter a valid email address'
      else if (v && f.kind === 'url' && !URL_RE.test(v)) next[f.name] = 'Enter a valid web address, for example example.com'
    })
    setErrors(next)
    return next
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate()
    if (Object.keys(found).length) {
      const first = fields.find((f) => found[f.name])
      if (first) document.querySelector(`[name="${first.name}"]`)?.focus()
      return
    }
    // Event name only: no personal data is written to localStorage.
    track('quote_form_demo_submit', { form: formId })
    setDone(true)
  }

  if (done) {
    return (
      <SuccessPanel
        title={successTitle}
        onReset={() => {
          setValues(empty())
          setErrors({})
          setDone(false)
        }}
      />
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className={`grid gap-5 ${bare ? '' : 'rounded-3xl border border-line bg-surface shadow-card p-5 sm:p-8'}`}>
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.full ? 'sm:col-span-2' : ''}>
            <Control
              as={f.as}
              type={f.type}
              name={f.name}
              label={f.label}
              required={f.required}
              hint={f.hint}
              options={f.options}
              emptyLabel={f.emptyLabel}
              placeholder={f.placeholder}
              value={values[f.name]}
              error={errors[f.name]}
              onChange={(e) => setField(f.name, e.target.value)}
            />
          </div>
        ))}
      </div>
      {chips && <ChipGroup label={chips.label} options={chips.options} selected={values[chips.name]} onToggle={toggleChip} />}
      <button type="submit" className="btn btn-primary w-full">
        <Send className="h-4 w-4" aria-hidden="true" />
        {submitLabel}
      </button>
      {note && <p className="text-center text-sm text-muted">{note}</p>}
      <DemoNotice />
    </form>
  )
}

export default QuoteForm
