import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import Split from '../components/ui/Split'
import { Resource } from '../components/ui/States'
import Timeline from '../components/ui/Timeline'
import { useSite } from '../hooks/useData'
import { useSeo } from '../hooks/useSeo'
import { paragraphs } from '../utils/format'

const Prose = ({ text }) => (
  <div className="max-w-2xl space-y-5 text-lg text-muted">
    {paragraphs(text).map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
  </div>
)

export default function About() {
  useSeo({
    title: 'About',
    description: 'Background, education and development journey of Sakchhyam Rupakheti, a BSc CSIT student and backend-focused developer in Kathmandu.',
  })
  const site = useSite()

  return (
    <Resource resource={site}>
      {({ profile, timeline, skills }) => {
        const education = timeline.filter((entry) => entry.kind === 'education')
        const milestones = timeline.filter((entry) => entry.kind === 'milestone')
        const fundamentals = skills.find((category) => category.name === 'Computer Science')
        return (
          <>
            <PageHeader eyebrow="About" title={profile.about_lead || `About ${profile.full_name}`} />
            <Container className="pb-16 sm:pb-24">
              <Split label="Background"><Prose text={profile.about} /></Split>
              {education.length > 0 && <Split label="Education"><Timeline entries={education} /></Split>}
              <Split label="Technical background">
                <p className="max-w-2xl text-lg text-muted">
                  I work mainly in Python and Django, with C and C++ from my coursework and JavaScript and React on the
                  frontend.{fundamentals && ` On the fundamentals side: ${fundamentals.skills.join(', ').toLowerCase()}.`}
                </p>
                <Button to="/skills" variant="secondary" className="mt-6">See all skills</Button>
              </Split>
              {milestones.length > 0 && <Split label="Development journey"><Timeline entries={milestones} /></Split>}
              {profile.goals && <Split label="Interests and goals"><Prose text={profile.goals} /></Split>}
            </Container>
          </>
        )
      }}
    </Resource>
  )
}
