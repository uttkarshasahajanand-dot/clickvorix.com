import { O } from './original'

const clean = (t) => t.replace(/ \*$/, '')

// Builds DemoForm field specs from the transferred Admontra form definitions.
export const quoteFieldsFromData = (fields) =>
  fields.map((f) => {
    const base = { name: f.name, label: clean(f.label), required: !!f.required, half: true }
    if (f.checks) return { ...base, type: 'chips', options: f.checks, half: false }
    if (f.select) return { ...base, type: 'select', selectLabel: f.select, options: f.options }
    if (f.textarea) return { ...base, type: 'textarea', placeholder: f.placeholder, rows: 4, maxLength: 2000, half: false }
    return { ...base, type: f.type || 'text', placeholder: f.placeholder }
  })

const g = O.quoteGeneral
export const generalQuoteFields = [
  { name: 'name', label: g.namePh, hideLabel: true, placeholder: g.namePh, type: 'text', required: true, half: true, autoComplete: 'name' },
  { name: 'email', label: g.emailPh, hideLabel: true, placeholder: g.emailPh, type: 'email', required: true, half: true, autoComplete: 'email' },
  { name: 'website', label: g.websitePh, hideLabel: true, placeholder: g.websitePh, type: 'url', required: true },
  { name: 'budget', label: g.budgetLabel, type: 'select', selectLabel: g.budgetLabel, options: g.budgetOptions, required: true, half: true },
  { name: 'goal', label: g.goalPh, hideLabel: true, placeholder: g.goalPh, type: 'text', required: true, half: true },
  { name: 'channels', label: g.channelsLabel, type: 'chips', options: g.channels },
  { name: 'message', label: g.messagePh, hideLabel: true, placeholder: g.messagePh, type: 'textarea', required: true, rows: 5, maxLength: 2000 },
]

const c = O.contact
export const contactFieldsOriginal = [
  { name: 'name', label: c.fields.name.label, placeholder: c.fields.name.placeholder, type: 'text', required: true, autoComplete: 'name', half: true },
  { name: 'email', label: c.fields.email.label, placeholder: c.fields.email.placeholder, type: 'email', required: true, autoComplete: 'email', half: true },
  { name: 'phone', label: c.fields.phone.label, placeholder: c.fields.phone.placeholder, type: 'tel', autoComplete: 'tel', half: true },
  { name: 'company', label: c.fields.company.label, placeholder: c.fields.company.placeholder, type: 'text', autoComplete: 'organization', half: true },
  { name: 'service', label: c.fields.service.label, selectLabel: c.fields.service.placeholder, type: 'select', options: c.services },
  { name: 'message', label: c.fields.message.label, placeholder: c.fields.message.placeholder, type: 'textarea', required: true, rows: 5, maxLength: 2000 },
]

const m = O.career.modalFields
export const quickApplyFields = [
  { name: 'position', label: m.position, type: 'text', readOnly: true },
  { name: 'name', label: m.name, placeholder: m.namePh, type: 'text', required: true, autoComplete: 'name', half: true },
  { name: 'email', label: m.email, placeholder: m.emailPh, type: 'email', required: true, autoComplete: 'email', half: true },
  { name: 'phone', label: m.phone, placeholder: m.phonePh, type: 'tel', required: true, autoComplete: 'tel', half: true },
  { name: 'message', label: m.message, placeholder: m.messagePh, type: 'textarea', required: true, rows: 4, maxLength: 2000 },
]

const a = O.apply.fields
export const fullApplyFields = [
  { name: 'position', label: a.position, type: 'select', options: O.apply.positions, selectLabel: a.selectPosition, required: true },
  { name: 'experience', label: a.experience, placeholder: a.experiencePh, type: 'text', required: true, half: true },
  { name: 'name', label: a.name, placeholder: a.namePh, type: 'text', required: true, autoComplete: 'name', half: true },
  { name: 'email', label: a.email, placeholder: a.emailPh, type: 'email', required: true, autoComplete: 'email', half: true },
  { name: 'phone', label: a.phone, placeholder: a.phonePh, type: 'tel', required: true, autoComplete: 'tel', half: true },
  { name: 'working', label: a.working, type: 'select', options: [a.no, a.yes], selectLabel: a.working, half: true },
  { name: 'company', label: a.company, placeholder: a.companyPh, type: 'text', half: true },
  { name: 'current', label: a.current, placeholder: a.currentPh, type: 'text', required: true, half: true },
  { name: 'expected', label: a.expected, placeholder: a.expectedPh, type: 'text', required: true, half: true },
  { name: 'notice', label: a.notice, placeholder: a.noticePh, type: 'text', half: true },
  { name: 'resume', label: a.resume, type: 'file', accept: '.pdf,.doc,.docx', maxMB: 5, required: true, hint: a.drop + '. ' + a.accepted },
  { name: 'cover', label: a.cover, placeholder: a.coverPh, type: 'textarea', required: true, rows: 6, maxLength: 2000 },
]
