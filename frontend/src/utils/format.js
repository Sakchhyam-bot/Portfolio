const monthYear = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' })
const fullDate = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' })

/** "2026-05-19" -> "May 2026" */
export const formatMonth = (iso) => (iso ? monthYear.format(new Date(iso)) : '')

/** ISO timestamp -> "19 May 2026" */
export const formatDate = (iso) => (iso ? fullDate.format(new Date(iso)) : '')

/** Split admin text into paragraphs on blank lines. */
export const paragraphs = (text) => (text || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)

/** "https://github.com/user/repo" -> "user/repo" */
export const repoName = (url) => (url || '').replace(/^https?:\/\/github\.com\//, '').replace(/\/$/, '')

export const cx = (...classes) => classes.filter(Boolean).join(' ')
