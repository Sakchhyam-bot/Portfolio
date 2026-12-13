import { CheckCircle2, LoaderCircle, Send } from 'lucide-react'
import { useState } from 'react'
import { errorMessage, sendMessage } from '../services/api'
import Button from './ui/Button'
import Field from './ui/Field'

const EMPTY = { name: '', email: '', subject: '', message: '', website: '' }

// Mirrors the server rules so most mistakes are caught before a request is made.
function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.'
  if (values.message.trim().length < 10) errors.message = 'Please write at least a sentence.'
  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const bind = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (event) => setValues((current) => ({ ...current, [name]: event.target.value })),
  })

  async function handleSubmit(event) {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return

    setStatus({ state: 'sending', message: '' })
    try {
      const { detail } = await sendMessage(values)
      setValues(EMPTY)
      setStatus({ state: 'success', message: detail })
    } catch (error) {
      const data = error.response?.data
      if (error.response?.status === 400 && data && !data.detail) {
        // Field errors from the API: { email: ["Enter a valid email address."] }
        setErrors(Object.fromEntries(Object.entries(data).map(([field, messages]) => [field, [].concat(messages)[0]])))
        setStatus({ state: 'error', message: 'Please check the highlighted fields.' })
      } else {
        setStatus({ state: 'error', message: errorMessage(error, 'Your message could not be sent. Please try again.') })
      }
    }
  }

  if (status.state === 'success') {
    return (
      <div role="status" className="rounded-md border border-line bg-surface p-6 sm:p-8">
        <CheckCircle2 className="text-ok" aria-hidden />
        <h2 className="mt-4 text-xl font-semibold tracking-tight">Message sent</h2>
        <p className="mt-2 text-muted">{status.message}</p>
        <Button variant="secondary" className="mt-6" onClick={() => setStatus({ state: 'idle', message: '' })}>
          Send another message
        </Button>
      </div>
    )
  }

  const sending = status.state === 'sending'
  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" autoComplete="name" maxLength={100} required {...bind('name')} />
        <Field label="Email" type="email" autoComplete="email" inputMode="email" required {...bind('email')} />
      </div>
      <Field label="Subject" maxLength={150} required {...bind('subject')} />
      <Field label="Message" multiline maxLength={5000} required {...bind('message')} />

      {/* Honeypot: invisible to people, tempting to bots. */}
      <div className="hidden" aria-hidden>
        <label>Website<input tabIndex={-1} autoComplete="off" name="website" value={values.website} onChange={bind('website').onChange} /></label>
      </div>

      {status.state === 'error' && <p role="alert" className="text-sm text-danger">{status.message}</p>}

      <Button type="submit" disabled={sending} className="w-full sm:w-auto">
        {sending ? <LoaderCircle size={16} className="animate-spin" aria-hidden /> : <Send size={16} aria-hidden />}
        {sending ? 'Sending…' : 'Send message'}
      </Button>
    </form>
  )
}
