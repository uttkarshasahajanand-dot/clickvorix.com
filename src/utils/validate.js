const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[\d\s().-]{7,20}$/

const looksLikeUrl = (v) => {
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`)
    return u.hostname.includes('.') && !/\s/.test(v)
  } catch {
    return false
  }
}

export function validateField(f, value) {
  const label = (f.label || f.name).replace(/\s*\(optional\)/i, '')
  const empty =
    value === undefined || value === null || value === '' || value === false ||
    (Array.isArray(value) && value.length === 0)

  if (f.type === 'checkbox') return f.required && !value ? 'Please tick this box to continue.' : ''
  if (empty) return f.required ? `${label} is required.` : ''

  switch (f.type) {
    case 'email':
      return EMAIL.test(String(value).trim()) ? '' : 'Enter a valid email address, like name@company.com.'
    case 'tel':
      return PHONE.test(String(value).trim()) && String(value).replace(/\D/g, '').length >= 7
        ? ''
        : 'Enter a valid phone number (digits, spaces, + or dashes).'
    case 'url':
      return looksLikeUrl(String(value).trim()) ? '' : 'Enter a valid web address, like example.com.'
    case 'textarea': {
      const len = String(value).trim().length
      if (f.minLength && len < f.minLength) return `Please write at least ${f.minLength} characters (${len} so far).`
      if (f.maxLength && len > f.maxLength) return `Please keep this under ${f.maxLength} characters.`
      return ''
    }
    case 'file': {
      const file = value
      if (f.accept) {
        const ok = f.accept.split(',').some((a) => file.name.toLowerCase().endsWith(a.trim()))
        if (!ok) return `Unsupported file type. Use ${f.accept.replace(/\./g, '').split(',').join(', ').toUpperCase()}.`
      }
      if (f.maxMB && file.size > f.maxMB * 1024 * 1024) return `File is too large. Maximum size is ${f.maxMB} MB.`
      return ''
    }
    default:
      return String(value).trim().length === 0 && f.required ? `${label} is required.` : ''
  }
}

export function validateAll(fields, values) {
  const errors = {}
  fields.forEach((f) => {
    const msg = validateField(f, values[f.name])
    if (msg) errors[f.name] = msg
  })
  return errors
}
