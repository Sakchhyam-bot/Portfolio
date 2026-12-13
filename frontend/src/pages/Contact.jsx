import { MapPin } from 'lucide-react'
import ContactForm from '../components/ContactForm'
import Availability from '../components/ui/Availability'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import { SocialList } from '../components/ui/SocialLinks'
import { useSite } from '../hooks/useData'
import { useSeo } from '../hooks/useSeo'

export default function Contact() {
  useSeo({
    title: 'Contact',
    description: 'Get in touch with Sakchhyam Rupakheti about internships, junior developer roles or projects.',
  })
  // The form works even if profile data is still loading or unavailable.
  const { data } = useSite()

  return (
    <>
      <PageHeader eyebrow="Contact" title="Let's build something worth building.">
        <p>Have a role, a project or a question? Send a message and I'll reply by email.</p>
      </PageHeader>
      <Container className="grid gap-x-16 gap-y-14 pb-16 sm:pb-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <section aria-labelledby="form-heading">
          <h2 id="form-heading" className="eyebrow mb-6">Send a message</h2>
          <ContactForm />
        </section>

        <aside aria-labelledby="direct-heading">
          <h2 id="direct-heading" className="eyebrow mb-6">Reach me directly</h2>
          <SocialList socials={data?.socials} email={data?.profile?.email} />
          {data?.profile && (
            <div className="mt-8 space-y-3">
              <p className="flex items-center gap-2.5 font-mono text-xs tracking-wide text-muted">
                <MapPin size={14} className="text-faint" aria-hidden /> {data.profile.location}
              </p>
              <Availability profile={data.profile} />
            </div>
          )}
        </aside>
      </Container>
    </>
  )
}
