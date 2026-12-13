import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

/** Compact index-style entry for the full project list. */
export default function ProjectRow({ project }) {
  return (
    <li className="group relative grid gap-x-8 gap-y-1.5 border-b border-line py-5 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_auto] md:items-baseline">
      <h3 className="text-lg font-medium tracking-tight">
        <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
          {project.title}
        </Link>
      </h3>
      <p className="text-muted">{project.summary}</p>
      <p className="eyebrow flex items-center gap-3 md:justify-end">
        <span>{project.category_label}</span>
        {project.period && <span className="hidden sm:inline">{project.period}</span>}
        <ArrowUpRight size={15} className="hidden text-faint transition-colors group-hover:text-accent md:block" aria-hidden />
      </p>
    </li>
  )
}
