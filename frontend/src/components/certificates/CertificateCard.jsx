import { BadgeCheck, Expand } from 'lucide-react'
import { formatMonth } from '../../utils/format'
import Button from '../ui/Button'

export default function CertificateCard({ certificate, onView }) {
  const { title, issuer, platform, issued_on, image, document, verify_url, credential_id } = certificate
  const view = image ? { onClick: () => onView(certificate) } : document ? { href: document } : null

  return (
    <article className="flex h-full flex-col">
      {image ? (
        <button type="button" onClick={() => onView(certificate)} className="group relative block overflow-hidden rounded-md border border-line bg-white" aria-label={`View certificate: ${title}`}>
          <img src={image} alt={`${title} certificate issued by ${issuer}`} loading="lazy" className="aspect-[4/3] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]" />
          <span className="absolute right-2 bottom-2 inline-flex size-9 items-center justify-center rounded-md bg-black/70 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden>
            <Expand size={16} />
          </span>
        </button>
      ) : (
        <div className="flex aspect-[4/3] items-center justify-center rounded-md border border-line bg-surface">
          <span className="eyebrow">{issuer}</span>
        </div>
      )}

      <p className="eyebrow mt-4">{formatMonth(issued_on)}{platform && ` · ${platform}`}</p>
      <h3 className="mt-2 text-lg leading-snug font-medium tracking-tight">{title}</h3>
      <p className="mt-1 text-sm text-muted">{issuer}</p>
      {credential_id && <p className="mt-1 font-mono text-xs text-faint">ID {credential_id}</p>}

      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        {view && <Button variant="secondary" {...view}>View certificate</Button>}
        {verify_url && (
          <Button variant="ghost" href={verify_url}>
            <BadgeCheck size={16} aria-hidden /> Verify credential
          </Button>
        )}
      </div>
    </article>
  )
}
