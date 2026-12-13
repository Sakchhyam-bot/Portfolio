import { ExternalLink, LoaderCircle, LogOut, Mail, MailOpen, Trash2 } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import Field from '../components/ui/Field'
import { Empty } from '../components/ui/States'
import { useSeo } from '../hooks/useSeo'
import { deleteMessage, errorMessage, fetchMessages, fetchMessageStats, login, setMessageRead } from '../services/api'
import { clearTokens, getTokens, setTokens } from '../services/tokens'
import { cx, formatDate } from '../utils/format'

// Django Admin lives next to the API: https://api.example.com/api -> https://api.example.com/admin/
const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || `${(import.meta.env.VITE_API_URL || '/api').replace(/\/api\/?$/, '')}/admin/`

function LoginForm({ onSuccess }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setBusy(true)
    setError('')
    try {
      setTokens(await login({ username: form.get('username'), password: form.get('password') }))
      onSuccess()
    } catch (failure) {
      setError(failure.response?.status === 401 ? 'Wrong username or password.' : errorMessage(failure))
      setBusy(false)
    }
  }

  return (
    <Container className="max-w-md py-16 sm:py-24">
      <p className="eyebrow">Admin</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Sign in</h1>
      <p className="mt-2 text-muted">Portfolio dashboard access.</p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <Field label="Username" name="username" autoComplete="username" required />
        <Field label="Password" name="password" type="password" autoComplete="current-password" required />
        {error && <p role="alert" className="text-sm text-danger">{error}</p>}
        <Button type="submit" disabled={busy} className="w-full">
          {busy && <LoaderCircle size={16} className="animate-spin" aria-hidden />} Sign in
        </Button>
      </form>
    </Container>
  )
}

function Message({ message, onToggle, onDelete }) {
  return (
    <li className={cx('border-b border-line py-5', !message.is_read && 'border-l-2 border-l-accent pl-4')}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className={cx('text-lg tracking-tight', message.is_read ? 'font-normal text-muted' : 'font-semibold')}>{message.subject}</h2>
        <time className="font-mono text-xs text-faint" dateTime={message.created_at}>{formatDate(message.created_at)}</time>
      </div>
      <p className="mt-1 text-sm text-muted">
        {message.name} · <a href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`} className="link">{message.email}</a>
      </p>
      <p className="mt-3 max-w-3xl whitespace-pre-wrap break-words">{message.message}</p>
      <div className="mt-3 -ml-3 flex flex-wrap gap-1">
        <Button variant="ghost" onClick={() => onToggle(message)}>
          {message.is_read ? <Mail size={16} aria-hidden /> : <MailOpen size={16} aria-hidden />}
          Mark as {message.is_read ? 'unread' : 'read'}
        </Button>
        <Button variant="ghost" onClick={() => onDelete(message)}><Trash2 size={16} aria-hidden /> Delete</Button>
      </div>
    </li>
  )
}

function Inbox({ onSignOut }) {
  const [page, setPage] = useState(1)
  const [inbox, setInbox] = useState(null)
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    try {
      const [list, counts] = await Promise.all([fetchMessages(page), fetchMessageStats()])
      setInbox(list)
      setStats(counts)
      setError('')
    } catch (failure) {
      if (failure.response?.status === 401) onSignOut()
      else setError(errorMessage(failure))
    }
  }, [page, onSignOut])

  useEffect(() => {
    refresh()
  }, [refresh])

  const act = (action) => async (message) => {
    try {
      await action(message)
      await refresh()
    } catch (failure) {
      setError(errorMessage(failure))
    }
  }
  const toggle = act((message) => setMessageRead(message.id, !message.is_read))
  const remove = act((message) => window.confirm(`Delete the message from ${message.name}?`) && deleteMessage(message.id))

  return (
    <Container className="py-12 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">Messages</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button href={ADMIN_URL} variant="secondary">Edit site content <ExternalLink size={15} aria-hidden /></Button>
          <Button variant="ghost" onClick={onSignOut}><LogOut size={16} aria-hidden /> Sign out</Button>
        </div>
      </div>

      {stats && (
        <dl className="mt-8 grid max-w-sm grid-cols-2 gap-6 border-y border-line py-5">
          {[['Total', stats.total], ['Unread', stats.unread]].map(([label, value]) => (
            <div key={label}>
              <dt className="eyebrow">{label}</dt>
              <dd className="mt-1 font-mono text-3xl">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {error && <p role="alert" className="mt-6 text-sm text-danger">{error}</p>}
      {!inbox && !error && <p className="mt-10 text-muted" role="status">Loading messages…</p>}
      {inbox?.results.length === 0 && <div className="mt-8"><Empty>No messages yet.</Empty></div>}

      {inbox?.results.length > 0 && (
        <ul className="mt-8 border-t border-line">
          {inbox.results.map((message) => <Message key={message.id} message={message} onToggle={toggle} onDelete={remove} />)}
        </ul>
      )}

      {inbox && (inbox.previous || inbox.next) && (
        <div className="mt-8 flex items-center gap-3">
          <Button variant="secondary" disabled={!inbox.previous} onClick={() => setPage((value) => value - 1)}>Newer</Button>
          <Button variant="secondary" disabled={!inbox.next} onClick={() => setPage((value) => value + 1)}>Older</Button>
          <span className="font-mono text-xs text-faint">Page {page}</span>
        </div>
      )}
    </Container>
  )
}

export default function Dashboard() {
  useSeo({ title: 'Dashboard', noindex: true })
  const [signedIn, setSignedIn] = useState(() => Boolean(getTokens().refresh))

  const signOut = useCallback(() => {
    clearTokens()
    setSignedIn(false)
  }, [])

  return signedIn ? <Inbox onSignOut={signOut} /> : <LoginForm onSuccess={() => setSignedIn(true)} />
}
