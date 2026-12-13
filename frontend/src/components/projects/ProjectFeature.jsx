import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Tags from '../ui/Tags'

/** Large entry used for featured projects. */
export default function ProjectFeature({ project, index }) {
  return (
    <article className="group relative flex h-full flex-col border-t border-line-strong pt-5">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow">
          <span className="text-accent">{String(index + 1).padStart(2, '0')}</span> / {project.category_label}
        </p>
        {project.period && <p className="eyebrow">{project.period}</p>}
      </div>

      {project.thumbnail && (
        <img
          src={project.thumbnail}
          alt={`Screenshot of ${project.title}`}
          loading="lazy"
          className="mt-5 aspect-[16/10] w-full rounded-md border border-line object-cover object-top"
        />
      )}

      <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
        <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
          {project.title}
        </Link>
      </h3>
      <p className="mt-3 text-muted">{project.summary}</p>
      <Tags items={project.technologies} limit={6} className="mt-5" />

      <p className="mt-auto flex items-center gap-1.5 pt-6 text-sm text-muted group-hover:text-accent">
        Read the case study
        <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
      </p>
    </article>
  )
}
