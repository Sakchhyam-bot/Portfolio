import { Link } from 'react-router-dom'
import { NAV, SITE } from '../../data/site'
import { useSite } from '../../hooks/useData'
import Container from '../ui/Container'
import { SocialIcons } from '../ui/SocialLinks'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const { data } = useSite()

  return (
    <footer className="no-print mt-auto border-t border-line">
      <Container className="flex flex-col gap-8 py-10 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-medium tracking-tight">{SITE.name}</p>
          <p className="mt-1 text-sm text-muted">{data?.profile?.location || 'Kathmandu, Nepal'}</p>
          <div className="mt-3 -ml-3"><SocialIcons socials={data?.socials} /></div>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 text-sm sm:grid-cols-3">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="inline-flex min-h-10 items-center text-muted hover:text-ink">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <Container className="flex flex-wrap items-center justify-between gap-2 border-t border-line py-5 font-mono text-xs text-faint">
        <p>© {YEAR} {SITE.name}</p>
        <Link to="/dashboard" className="inline-flex min-h-10 items-center hover:text-ink">Admin</Link>
      </Container>
    </footer>
  )
}
