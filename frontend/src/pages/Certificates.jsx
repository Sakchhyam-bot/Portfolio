import { BadgeCheck } from 'lucide-react'
import { useMemo, useState } from 'react'
import CertificateCard from '../components/certificates/CertificateCard'
import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import FilterTabs from '../components/ui/FilterTabs'
import Lightbox from '../components/ui/Lightbox'
import PageHeader from '../components/ui/PageHeader'
import { Empty, Resource } from '../components/ui/States'
import { useCertificates } from '../hooks/useData'
import { useSeo } from '../hooks/useSeo'

function CertificateBrowser({ certificates }) {
  const [filter, setFilter] = useState('all')
  const [viewing, setViewing] = useState(null)

  // Filters are built from the categories that actually have certificates.
  const options = useMemo(() => {
    const categories = new Map()
    certificates.forEach((c) => categories.set(c.category, { value: c.category, label: c.category_label, count: (categories.get(c.category)?.count || 0) + 1 }))
    return [{ value: 'all', label: 'All', count: certificates.length }, ...categories.values()]
  }, [certificates])

  const visible = filter === 'all' ? certificates : certificates.filter((c) => c.category === filter)

  return (
    <Container className="pb-16 sm:pb-24">
      {options.length > 2 && <FilterTabs label="Filter certificates" options={options} value={filter} onChange={setFilter} />}
      {visible.length === 0 ? (
        <Empty>No certificates yet.</Empty>
      ) : (
        <ul className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((certificate) => (
            <li key={certificate.id}><CertificateCard certificate={certificate} onView={setViewing} /></li>
          ))}
        </ul>
      )}

      {viewing && (
        <Lightbox image={viewing.image} alt={`${viewing.title} certificate issued by ${viewing.issuer}`} caption={viewing.title} onClose={() => setViewing(null)}>
          {viewing.verify_url && <Button href={viewing.verify_url}><BadgeCheck size={16} aria-hidden /> Verify credential</Button>}
          {viewing.document && <Button href={viewing.document} variant="secondary">Open PDF</Button>}
        </Lightbox>
      )}
    </Container>
  )
}

export default function Certificates() {
  useSeo({
    title: 'Certificates',
    description: 'Course certificates earned by Sakchhyam Rupakheti, each with a link to the issuer\'s verification page.',
  })
  const certificates = useCertificates()

  return (
    <>
      <PageHeader eyebrow="Certificates" title="What I have learned, verified">
        <p>Courses I have completed. Each credential links to the issuer's own verification page.</p>
      </PageHeader>
      <Resource resource={certificates}>{(data) => <CertificateBrowser certificates={data} />}</Resource>
    </>
  )
}
