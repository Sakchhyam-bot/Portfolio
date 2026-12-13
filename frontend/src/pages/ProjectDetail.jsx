import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import ProjectLinks from '../components/projects/ProjectLinks'
import Container from '../components/ui/Container'
import Split from '../components/ui/Split'
import { ErrorState, Loading } from '../components/ui/States'
import Tags from '../components/ui/Tags'
import { useProject, useProjects } from '../hooks/useData'
import { useSeo } from '../hooks/useSeo'
import { paragraphs, repoName } from '../utils/format'
import NotFound from './NotFound'

const Prose = ({ text }) => (
  <div className="max-w-2xl space-y-4 text-lg text-muted">
    {paragraphs(text).map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
  </div>
)

function NextProject({ slug }) {
  const { data } = useProjects()
  if (!data || data.length < 2) return null
  const next = data[(data.findIndex((project) => project.slug === slug) + 1) % data.length]
  return (
    <Link to={`/projects/${next.slug}`} className="group flex items-center justify-between gap-6 border-t border-line py-8">
      <span>
        <span className="eyebrow block">Next project</span>
        <span className="mt-1 block text-2xl font-semibold tracking-tight group-hover:text-accent">{next.title}</span>
      </span>
      <ArrowRight className="shrink-0 text-faint transition-all group-hover:translate-x-1 group-hover:text-accent" aria-hidden />
    </Link>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const { data: project, error, loading, retry } = useProject(slug)
  useSeo({ title: project?.title || 'Project', description: project?.summary, noindex: Boolean(error?.notFound) })

  if (loading) return <Loading label="Loading project" />
  if (error?.notFound) return <NotFound />
  if (error) return <ErrorState message={error.message} onRetry={retry} />

  return (
    <Container as="article" className="pt-10 pb-4 sm:pt-14">
      <Link to="/projects" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-accent">
        <ArrowLeft size={15} aria-hidden /> All projects
      </Link>

      <header className="pt-6 pb-10 sm:pb-14">
        <p className="eyebrow">
          {project.category_label}
          {project.period && ` · ${project.period}`}
        </p>
        <h1 className="title mt-4 max-w-3xl">{project.title}</h1>
        <p className="mt-5 max-w-2xl text-xl text-muted">{project.summary}</p>
        <ProjectLinks project={project} className="mt-8" />
      </header>

      {project.thumbnail && (
        <img src={project.thumbnail} alt={`Screenshot of ${project.title}`} className="mb-10 w-full rounded-md border border-line" />
      )}

      {project.overview && <Split label="Overview"><Prose text={project.overview} /></Split>}
      {project.problem && <Split label="The problem"><Prose text={project.problem} /></Split>}
      {project.implementation && <Split label="Implementation"><Prose text={project.implementation} /></Split>}

      {project.code_excerpt && (
        <Split label="From the code">
          <figure className="overflow-hidden rounded-md border border-line bg-surface">
            <figcaption className="border-b border-line px-4 py-2.5 font-mono text-xs text-faint">
              {repoName(project.github_url)}/{project.code_excerpt_path}
            </figcaption>
            <pre className="overflow-x-auto p-4 font-mono text-[0.8125rem] leading-relaxed text-ink" tabIndex={0}>
              <code>{project.code_excerpt}</code>
            </pre>
          </figure>
        </Split>
      )}

      {project.features.length > 0 && (
        <Split label="Key features">
          <ul className="max-w-2xl border-t border-line text-lg">
            {project.features.map((feature, index) => (
              <li key={feature} className="flex gap-4 border-b border-line py-3">
                <span className="pt-1.5 font-mono text-xs text-faint">{String(index + 1).padStart(2, '0')}</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </Split>
      )}

      {project.challenges && <Split label="Decisions and limitations"><Prose text={project.challenges} /></Split>}

      {project.images.length > 0 && (
        <Split label="Screenshots">
          <div className="grid gap-6 sm:grid-cols-2">
            {project.images.map((image) => (
              <figure key={image.id}>
                <img src={image.image} alt={image.caption || `Screenshot of ${project.title}`} loading="lazy" className="w-full rounded-md border border-line" />
                {image.caption && <figcaption className="mt-2 text-sm text-faint">{image.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </Split>
      )}

      <Split label="Technologies">
        <Tags items={project.technologies} />
        <ProjectLinks project={project} className="mt-8" />
      </Split>

      <NextProject slug={slug} />
    </Container>
  )
}
