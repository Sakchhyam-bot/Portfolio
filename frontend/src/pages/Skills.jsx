import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import { Resource } from '../components/ui/States'
import { useSite } from '../hooks/useData'
import { useSeo } from '../hooks/useSeo'

export default function Skills() {
  useSeo({
    title: 'Skills',
    description: 'Technical skills of Sakchhyam Rupakheti: Python, C, C++, JavaScript, Django, Django REST Framework, PostgreSQL, Docker and Git.',
  })
  const site = useSite()

  return (
    <>
      <PageHeader eyebrow="Skills" title="Technologies I work with">
        <p>Grouped by where I use them. Everything listed here appears in my projects or coursework.</p>
      </PageHeader>
      <Resource resource={site}>
        {({ skills }) => (
          <Container className="pb-16 sm:pb-24">
            <dl>
              {skills.map((category, index) => (
                <div key={category.name} className="grid gap-x-10 gap-y-4 border-t border-line py-8 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] sm:py-10">
                  <dt>
                    <span className="eyebrow">{String(index + 1).padStart(2, '0')}</span>
                    <span className="mt-1 block text-xl font-semibold tracking-tight">{category.name}</span>
                    {category.description && <span className="mt-1 block text-sm text-muted">{category.description}</span>}
                  </dt>
                  <dd>
                    <ul className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <li key={skill} className="rounded-md border border-line px-3.5 py-2 text-[0.9375rem]">{skill}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        )}
      </Resource>
    </>
  )
}
