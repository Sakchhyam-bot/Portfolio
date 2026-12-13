import { Download, Printer } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import { Resource } from '../components/ui/States'
import { useCertificates, useProjects, useSite } from '../hooks/useData'
import { useSeo } from '../hooks/useSeo'
import { formatMonth } from '../utils/format'

function Block({ title, children }) {
  return (
    <section className="grid gap-x-10 gap-y-3 border-t border-line py-7 md:grid-cols-[10rem_minmax(0,1fr)] print:py-4">
      <h2 className="eyebrow md:pt-1">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

const Entry = ({ title, meta, children }) => (
  <div className="break-inside-avoid">
    <div className="flex flex-wrap items-baseline justify-between gap-x-6">
      <h3 className="font-medium">{title}</h3>
      {meta && <p className="font-mono text-xs text-faint">{meta}</p>}
    </div>
    {children && <div className="mt-1 text-[0.9375rem] text-muted">{children}</div>}
  </div>
)

export default function Resume() {
  useSeo({
    title: 'Resume',
    description: 'Resume of Sakchhyam Rupakheti: education, technical skills, projects and certificates.',
  })
  const site = useSite()
  const { data: projects } = useProjects()
  const { data: certificates } = useCertificates()

  return (
    <Resource resource={site}>
      {({ profile, socials, skills, timeline }) => {
        const education = timeline.filter((entry) => entry.kind === 'education')
        const selected = (projects || []).filter((project) => project.is_featured)
        const links = socials.filter((social) => ['github', 'linkedin'].includes(social.platform))
        return (
          <Container className="max-w-4xl pt-12 pb-16 sm:pt-16 sm:pb-24 print:max-w-none print:p-0">
            <header className="flex flex-col gap-6 pb-8 sm:flex-row sm:items-start sm:justify-between print:pb-4">
              <div>
                <p className="eyebrow no-print">Resume</p>
                <h1 className="mt-3 text-4xl font-semibold tracking-tight print:mt-0 print:text-3xl">{profile.full_name}</h1>
                <p className="mt-2 text-lg text-muted">{profile.headline}</p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-muted">
                  <li>{profile.location}</li>
                  {profile.email && <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>}
                  {links.map((link) => (
                    <li key={link.platform}><a href={link.url} className="hover:text-accent">{link.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</a></li>
                  ))}
                </ul>
              </div>
              <div className="no-print flex shrink-0 flex-wrap gap-3">
                {profile.resume && <Button href={profile.resume} download><Download size={16} aria-hidden /> Download PDF</Button>}
                <Button variant="secondary" onClick={() => window.print()}><Printer size={16} aria-hidden /> Print</Button>
              </div>
            </header>

            <Block title="Summary"><p className="text-muted">{profile.intro}</p></Block>

            {education.length > 0 && (
              <Block title="Education">
                <div className="space-y-4">
                  {education.map((entry) => (
                    <Entry key={entry.id} title={entry.title} meta={entry.period}>
                      {entry.organization && <p>{entry.organization}</p>}
                      <p>{entry.description}</p>
                    </Entry>
                  ))}
                </div>
              </Block>
            )}

            <Block title="Skills">
              <dl className="space-y-2 text-[0.9375rem]">
                {skills.map((category) => (
                  <div key={category.name} className="grid gap-x-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
                    <dt className="font-medium">{category.name}</dt>
                    <dd className="text-muted">{category.skills.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </Block>

            {selected.length > 0 && (
              <Block title="Projects">
                <div className="space-y-5">
                  {selected.map((project) => (
                    <Entry key={project.slug} title={<Link to={`/projects/${project.slug}`} className="hover:text-accent">{project.title}</Link>} meta={project.period}>
                      <p>{project.summary}</p>
                      <p className="mt-1 font-mono text-xs text-faint">{project.technologies.join(' · ')}</p>
                    </Entry>
                  ))}
                </div>
              </Block>
            )}

            {certificates?.length > 0 && (
              <Block title="Certificates">
                <div className="space-y-3">
                  {certificates.map((certificate) => (
                    <Entry key={certificate.id} title={certificate.title} meta={formatMonth(certificate.issued_on)}>
                      <p>{certificate.issuer}{certificate.platform && `, via ${certificate.platform}`}</p>
                    </Entry>
                  ))}
                </div>
              </Block>
            )}
          </Container>
        )
      }}
    </Resource>
  )
}
