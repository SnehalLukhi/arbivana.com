import { useId } from 'react'
import { AlertCircle, CheckCircle, Info } from 'lucide-react'

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const Field = ({ label, required, error, hint, children, htmlFor }) => (
  <div>
    <label htmlFor={htmlFor} className="field-label">
      {label}
      {required && <span className="text-coral-deep"> *</span>}
    </label>
    {children}
    {hint && !error && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
    {error && (
      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-coral-deep" role="alert">
        <AlertCircle className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
        {error}
      </p>
    )}
  </div>
)

// Generic labelled control. `as` is input | select | textarea.
export const Control = ({ as = 'input', label, name, value, onChange, error, required, hint, options, emptyLabel = 'Select an option', className = '', ...rest }) => {
  const id = useId()
  const props = {
    id,
    name,
    value,
    onChange,
    'aria-invalid': error ? 'true' : 'false',
    'aria-describedby': error ? `${id}-err` : undefined,
    className: `field-input ${className}`,
    ...rest,
  }
  let control
  if (as === 'select') {
    control = (
      <select {...props}>
        <option value="">{emptyLabel}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    )
  } else if (as === 'textarea') {
    control = <textarea rows={5} {...props} />
  } else {
    control = <input {...props} />
  }
  return (
    <Field label={label} required={required} error={error} hint={hint} htmlFor={id}>
      {control}
    </Field>
  )
}

export const ChipGroup = ({ label, options, selected, onToggle }) => (
  <fieldset>
    <legend className="field-label">{label}</legend>
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = selected.includes(o)
        return (
          <button
            key={o}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(o)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition duration-200 ${
              on
                ? 'border-coral-deep bg-coral-deep text-white'
                : 'border-line-strong bg-surface-alt text-body hover:border-coral/60 hover:text-coral-deep'
            }`}
          >
            {o}
          </button>
        )
      })}
    </div>
  </fieldset>
)

export const DemoNotice = () => (
  <p className="flex items-start gap-2 rounded-xl border border-line bg-surface shadow-card px-3.5 py-3 text-xs leading-relaxed text-muted">
    <Info className="mt-0.5 h-3.5 w-3.5 flex-none text-amber-deep" aria-hidden="true" />
    <span>
      Demo form: your details are checked in your browser only. Nothing is sent to a server or stored on one. To reach the team, email{' '}
      <a className="text-amber-deep underline-offset-2 hover:underline" href="mailto:info@arbivana.com">
        info@arbivana.com
      </a>
      .
    </span>
  </p>
)

export const SuccessPanel = ({ title, onReset }) => (
  <div className="rounded-2xl border border-coral/40 bg-coral/[0.06] p-8 text-center" role="status">
    <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-coral-deep text-white">
      <CheckCircle className="h-7 w-7" aria-hidden="true" />
    </span>
    <h3 className="font-display text-2xl font-bold text-strong">{title}</h3>
    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-body">
      Everything looks complete. Because this site is a front-end demo, nothing was transmitted. To get in touch, please email{' '}
      <a className="font-semibold text-coral-deep underline-offset-2 hover:underline" href="mailto:info@arbivana.com">
        info@arbivana.com
      </a>
      .
    </p>
    {onReset && (
      <button type="button" onClick={onReset} className="btn btn-ghost mt-6">
        Fill in another
      </button>
    )}
  </div>
)
