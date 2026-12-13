import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from './Container'

/** A titled band of a page, with an optional "see all" link. */
export default function Section({ eyebrow, title, link, children }) {
  return (
    <Container as="section" className="border-t border-line py-14 sm:py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 sm:mb-12">
        <div>
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
        </div>
        {link && (
          <Link to={link.to} className="group inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-accent">
            {link.label}
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        )}
      </div>
      {children}
    </Container>
  )
}
