import { ArrowUpRight } from 'lucide-react'
import BrandIcon from './BrandIcon'

/** Compact icon row (header, hero, footer). */
export function SocialIcons({ socials = [], only }) {
  const list = only ? socials.filter((s) => only.includes(s.platform)) : socials
  return (
    <ul className="flex items-center gap-1">
      {list.map((social) => (
        <li key={social.platform}>
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${social.label}: ${social.handle}`}
            className="inline-flex size-11 items-center justify-center rounded-md text-muted transition-colors hover:text-accent"
          >
            <BrandIcon platform={social.platform} />
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Full list with handles (contact page). */
export function SocialList({ socials = [], email }) {
  const rows = email ? [{ platform: 'email', label: 'Email', handle: email, url: `mailto:${email}` }, ...socials] : socials
  return (
    <ul className="border-t border-line">
      {rows.map((row) => (
        <li key={row.platform} className="border-b border-line">
          <a
            href={row.url}
            {...(row.platform !== 'email' && { target: '_blank', rel: 'noopener noreferrer' })}
            className="group flex min-h-16 items-center gap-4 py-3"
          >
            <span className="text-faint transition-colors group-hover:text-accent"><BrandIcon platform={row.platform} /></span>
            <span className="min-w-0 flex-1">
              <span className="eyebrow block">{row.label}</span>
              <span className="block truncate text-ink">{row.handle}</span>
            </span>
            <ArrowUpRight size={16} className="text-faint transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  )
}
