import { ArrowRight, Download, FileText, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProjectFeature from '../components/projects/ProjectFeature'
import Availability from '../components/ui/Availability'
import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import { SocialIcons } from '../components/ui/SocialLinks'
import { Resource } from '../components/ui/States'
import { useCertificates, useProjects, useSite } from '../hooks/useData'
import { useSeo } from '../hooks/useSeo'
import { formatMonth } from '../utils/format'

function Hero({ profile, socials }) {
  return (
    <Container as="section" className="grid gap-10 pt-12 pb-16 sm:pt-20 sm:pb-24 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end lg:gap-16">
      <div>
        <Availability profile={profile} />
        <h1 className="display mt-6">{profile.full_name}</h1>
        <p className="mt-5 max-w-2xl text-xl leading-snug text-ink sm:text-2xl">{profile.headline}</p>
        <p className="mt-5 max-w-xl text-muted">{profile.intro}</p>

        <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
          <Button to="/projects">View my work <ArrowRight size={16} aria-hidden /></Button>
          {profile.resume ? (
            <Button href={profile.resume} variant="secondary" download><Download size={16} aria-hidden /> Download resume</Button>
          ) : (
            <Button to="/resume" variant="secondary"><FileText size={16} aria-hidden /> View resume</Button>
          )}
          <Button to="/contact" variant="secondary">Get in touch</Button>
        </div>
        <div className="mt-4 -ml-3"><SocialIcons socials={socials} only={['github', 'linkedin']} /></div>
      </div>

      {profile.photo && (
        <figure className="max-w-xs lg:max-w-none">
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.full_name}`}
            width="1000"
            height="1250"
            fetchPriority="high"
            className="aspect-[4/5] w-full rounded-md border border-line object-cover"
          />
          <figcaption className="eyebrow mt-3 flex items-center gap-1.5">
            <MapPin size={13} aria-hidden /> {profile.location}
          </figcaption>
        </figure>
      )}
    </Container>
  )
}

function Focus({ profile, skills }) {
  return (
    <Section eyebrow="What I work with" title="Technical focus" link={{ to: '/skills', label: 'All skills' }}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        {profile.focus && (
          <p className="max-w-md text-lg text-muted">
            <span className="eyebrow mb-2 block">Current focus</span>
            {profile.focus}
          </p>
        )}
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {skills.slice(0, 4).map((category) => (
            <div key={category.name} className="border-t border-line pt-3">
              <dt className="eyebrow">{category.name}</dt>
              <dd className="mt-2 text-ink">{category.skills.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

function FeaturedWork() {
  const { data } = useProjects()
  const featured = (data || []).filter((project) => project.is_featured).slice(0, 4)
  if (!featured.length) return null
  return (
    <Section eyebrow="Selected work" title="Projects I've built" link={{ to: '/projects', label: 'All projects' }}>
      <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
        {featured.map((project, index) => (
          <Reveal key={project.slug} delay={(index % 2) * 0.08}>
            <ProjectFeature project={project} index={index} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Credentials({ achievements }) {
  const { data } = useCertificates()
  const rows = [
    ...achievements.map((a) => ({ key: `a${a.id}`, title: a.title, by: a.issuer, date: a.date })),
    ...(data || []).map((c) => ({ key: `c${c.id}`, title: c.title, by: c.issuer, date: c.issued_on })),
  ].slice(0, 4)
  if (!rows.length) return null
  return (
    <Section eyebrow="Latest achievements" title="Recent credentials" link={{ to: '/certificates', label: 'All certificates' }}>
      <ul className="border-t border-line">
        {rows.map((row) => (
          <li key={row.key} className="grid gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:items-baseline">
            <span className="eyebrow">{formatMonth(row.date)}</span>
            <span className="font-medium">{row.title}</span>
            <span className="text-sm text-muted">{row.by}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function ContactCta({ profile }) {
  return (
    <Container as="section" className="border-t border-line py-16 sm:py-24">
      <p className="eyebrow">Contact</p>
      <h2 className="title mt-4 max-w-2xl">Let's build something worth building.</h2>
      <p className="mt-4 max-w-xl text-muted">
        {profile.availability === 'unavailable'
          ? 'I am not looking for new work right now, but I am always glad to hear from other developers.'
          : `I'm open to ${profile.availability_note ? profile.availability_note.toLowerCase() : 'new opportunities'}. If you have a role or a project in mind, send me a message.`}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button to="/contact">Get in touch <ArrowRight size={16} aria-hidden /></Button>
        <Link to="/about" className="link text-sm">More about me</Link>
      </div>
    </Container>
  )
}

export default function Home() {
  useSeo()
  const site = useSite()

  return (
    <Resource resource={site}>
      {({ profile, socials, skills, achievements }) =>
        profile && (
          <>
            <Hero profile={profile} socials={socials} />
            <FeaturedWork />
            <Focus profile={profile} skills={skills} />
            <Credentials achievements={achievements} />
            <ContactCta profile={profile} />
          </>
        )
      }
    </Resource>
  )
}
