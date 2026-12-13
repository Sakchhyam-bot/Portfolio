import { AnimatePresence, m } from 'framer-motion'
import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import ProjectFeature from '../components/projects/ProjectFeature'
import ProjectRow from '../components/projects/ProjectRow'
import Container from '../components/ui/Container'
import FilterTabs from '../components/ui/FilterTabs'
import PageHeader from '../components/ui/PageHeader'
import { Empty, Resource } from '../components/ui/States'
import { useProjects } from '../hooks/useData'
import { useSeo } from '../hooks/useSeo'

const CATEGORIES = [
  { value: 'web', label: 'Web Development' },
  { value: 'backend', label: 'Backend' },
  { value: 'ai_ml', label: 'AI / Machine Learning' },
  { value: 'other', label: 'Other' },
]

function ProjectBrowser({ projects }) {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  const options = useMemo(
    () => [
      { value: 'all', label: 'All Projects', count: projects.length },
      { value: 'featured', label: 'Featured', count: projects.filter((p) => p.is_featured).length },
      ...CATEGORIES.map((c) => ({ ...c, count: projects.filter((p) => p.category === c.value).length })),
    ],
    [projects],
  )

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    return projects.filter((project) => {
      const inFilter = filter === 'all' || (filter === 'featured' ? project.is_featured : project.category === filter)
      const inSearch = !term || [project.title, project.summary, ...project.technologies].join(' ').toLowerCase().includes(term)
      return inFilter && inSearch
    })
  }, [projects, filter, query])

  // The default view separates featured work from the rest; any filter or search shows one flat list.
  const browsing = filter === 'all' && !query.trim()
  const featured = browsing ? visible.filter((p) => p.is_featured) : []
  const rest = browsing ? visible.filter((p) => !p.is_featured) : visible

  return (
    <Container className="pb-16 sm:pb-24">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <FilterTabs label="Filter projects" options={options} value={filter} onChange={setFilter} />
        <label className="relative block lg:w-64">
          <span className="sr-only">Search projects</span>
          <Search size={16} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-faint" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or technology"
            className="h-11 w-full rounded-md border border-line bg-transparent pr-3 pl-9 text-sm placeholder:text-faint hover:border-line-strong focus:border-ink focus:outline-none"
          />
        </label>
      </div>
      <p className="sr-only" role="status">{visible.length} projects shown</p>

      <AnimatePresence mode="wait" initial={false}>
        <m.div key={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
          {featured.length > 0 && (
            <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2">
              {featured.map((project, index) => <ProjectFeature key={project.slug} project={project} index={index} />)}
            </div>
          )}
          {rest.length > 0 && (
            <>
              {browsing && <h2 className="eyebrow mt-16 mb-4">More projects</h2>}
              <ul className={browsing ? 'border-t border-line' : 'mt-10 border-t border-line'}>
                {rest.map((project) => <ProjectRow key={project.slug} project={project} />)}
              </ul>
            </>
          )}
          {visible.length === 0 && <div className="mt-10"><Empty>No projects match this filter.</Empty></div>}
        </m.div>
      </AnimatePresence>
    </Container>
  )
}

export default function Projects() {
  useSeo({
    title: 'Projects',
    description: 'Backend, web and machine learning projects by Sakchhyam Rupakheti, built with Python, Django, Django REST Framework, PostgreSQL and Docker.',
  })
  const projects = useProjects()

  return (
    <>
      <PageHeader eyebrow="Projects" title="Things I've built">
        <p>From first Django apps to REST APIs with authentication. Each one links to its source code.</p>
      </PageHeader>
      <Resource resource={projects}>{(data) => <ProjectBrowser projects={data} />}</Resource>
    </>
  )
}
