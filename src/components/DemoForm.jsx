import { useId, useRef, useState } from 'react'
import { brand } from '../brand'
import { validateAll, validateField } from '../utils/validate'
import Icon from './Icon'

const initialValues = (fields, preset = {}) =>
  fields.reduce((acc, f) => {
    acc[f.name] = preset[f.name] ?? (f.type === 'chips' ? [] : f.type === 'checkbox' ? false : f.type === 'file' ? null : '')
    return acc
  }, {})

/**
 * Client-side only form: validates in the browser, never sends anything.
 * Success state is explicit about that.
 */
export default function DemoForm({
  fields,
  submitLabel = 'Submit',
  successTitle = 'Looks good',
  preset,
  inline = false,
  className = '',
}) {
  const uid = useId().replace(/:/g, '')
  const [values, setValues] = useState(() => initialValues(fields, preset))
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const formRef = useRef(null)

  const setVal = (f, v, validateNow = false) => {
    setValues((s) => ({ ...s, [f.name]: v }))
    if (validateNow || errors[f.name]) {
      setErrors((e) => ({ ...e, [f.name]: validateField(f, v) }))
    }
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = validateAll(fields, values)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      const el = formRef.current?.querySelector(`[name="${first}"]`) || formRef.current?.querySelector(`#${uid}-${first}`)
      el?.focus()
      return
    }
    setDone(true)
  }

  const reset = () => {
    setValues(initialValues(fields, preset))
    setErrors({})
    setDone(false)
  }

  if (done) {
    return (
      <div role="status" className={`glass-strong p-6 text-center sm:p-8 ${className}`}>
        <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-neon-lime/15 text-[#4d7c0f]">
          <Icon name="check" className="h-6 w-6" />
        </span>
        <h3 className="font-display text-xl font-semibold text-[#14102a]">{successTitle}</h3>
        <p className="mx-auto mt-3 max-w-md text-mist-300">{brand.demoNote}</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-mist-400">
          To reach the team, email <a className="text-[#0e7490] underline underline-offset-4" href={`mailto:${brand.email}`}>{brand.email}</a>.
        </p>
        <button type="button" onClick={reset} className="btn-ghost mt-6">Reset the form</button>
      </div>
    )
  }

  const renderField = (f) => {
    const id = `${uid}-${f.name}`
    const errId = `${id}-err`
    const err = errors[f.name]
    const aria = {
      'aria-invalid': err ? 'true' : undefined,
      'aria-describedby': err ? errId : undefined,
      'aria-required': f.required ? 'true' : undefined,
    }
    const label = (
      <label htmlFor={id} className={f.hideLabel ? 'sr-only' : 'field-label'}>
        {f.label}
        {f.required && <span className="text-[#be185d]" aria-hidden="true"> *</span>}
      </label>
    )
    const error = err && <p id={errId} role="alert" className="field-error">{err}</p>

    if (f.type === 'checkbox') {
      return (
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-mist-200">
            <input
              id={id}
              name={f.name}
              type="checkbox"
              checked={!!values[f.name]}
              onChange={(e) => setVal(f, e.target.checked, true)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-fuchsia-500"
              {...aria}
            />
            <span>{f.label}</span>
          </label>
          {error}
        </div>
      )
    }

    if (f.type === 'chips') {
      return (
        <fieldset>
          <legend className="field-label">{f.label}</legend>
          <div className="flex flex-wrap gap-2">
            {f.options.map((o) => {
              const cur = values[f.name] || []
              const on = cur.includes(o)
              return (
                <button
                  key={o}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setVal(f, on ? cur.filter((x) => x !== o) : [...cur, o])}
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${on ? 'border-neon-magenta bg-neon-magenta/20 text-[#14102a]' : 'border-[#14102a]/15 bg-[#14102a]/5 text-mist-200 hover:border-[#14102a]/40'}`}
                >
                  {on && <Icon name="check" className="-ml-1 mr-1 inline h-3.5 w-3.5" />}
                  {o}
                </button>
              )
            })}
          </div>
        </fieldset>
      )
    }

    let control
    if (f.type === 'select') {
      control = (
        <select id={id} name={f.name} className="field" value={values[f.name]} onChange={(e) => setVal(f, e.target.value, true)} {...aria}>
          <option value="">{f.selectLabel || 'Select an option'}</option>
          {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      )
    } else if (f.type === 'textarea') {
      control = (
        <>
          <textarea
            id={id}
            name={f.name}
            rows={f.rows || 4}
            maxLength={f.maxLength ? f.maxLength + 200 : undefined}
            className="field resize-y"
            value={values[f.name]}
            placeholder={f.placeholder}
            onChange={(e) => setVal(f, e.target.value)}
            onBlur={(e) => setVal(f, e.target.value, true)}
            {...aria}
          />
          {f.maxLength && <p className="mt-1 text-right text-xs text-mist-400">{values[f.name].length} / {f.maxLength}</p>}
        </>
      )
    } else if (f.type === 'file') {
      control = (
        <input
          id={id}
          name={f.name}
          type="file"
          accept={f.accept}
          className="field cursor-pointer file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-neon-violet/30 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#14102a]"
          onChange={(e) => setVal(f, e.target.files?.[0] || null, true)}
          {...aria}
        />
      )
    } else {
      control = (
        <input
          id={id}
          name={f.name}
          type={f.type === 'url' ? 'text' : f.type}
          inputMode={f.type === 'url' ? 'url' : undefined}
          autoComplete={f.autoComplete}
          placeholder={f.placeholder}
          readOnly={f.readOnly}
          className="field"
          value={values[f.name]}
          onChange={(e) => setVal(f, e.target.value)}
          onBlur={(e) => setVal(f, e.target.value, true)}
          {...aria}
        />
      )
    }
    return (
      <div>
        {label}
        {control}
        {f.hint && <p className="mt-1 text-xs text-mist-400">{f.hint}</p>}
        {error}
      </div>
    )
  }

  if (inline) {
    const f = fields[0]
    return (
      <form ref={formRef} noValidate onSubmit={submit} className={className}>
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="flex-1">{renderField(f)}</div>
          <button type="submit" className="btn-primary self-start">{submitLabel}</button>
        </div>
        <p className="mt-2 text-xs text-mist-400">Demo only: nothing is stored or sent.</p>
      </form>
    )
  }

  return (
    <form ref={formRef} noValidate onSubmit={submit} className={`glass-strong space-y-5 p-5 sm:p-8 ${className}`}>
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.half ? '' : 'sm:col-span-2'}>{renderField(f)}</div>
        ))}
      </div>
      <button type="submit" className="btn-primary w-full sm:w-auto">{submitLabel}</button>
      <p className="text-xs text-mist-400">{brand.demoNote}</p>
    </form>
  )
}
