import { cx } from '../../utils/format'

const tone = { open: 'bg-ok', limited: 'bg-accent', unavailable: 'bg-faint' }

/** Availability status, set from the admin. */
export default function Availability({ profile, className }) {
  if (!profile) return null
  return (
    <p className={cx('flex items-center gap-2.5 font-mono text-xs tracking-wide text-muted', className)}>
      <span className={cx('size-2 shrink-0 rounded-full', tone[profile.availability])} aria-hidden />
      <span>
        {profile.availability_label}
        {profile.availability !== 'unavailable' && profile.availability_note && (
          <span className="text-faint"> · {profile.availability_note}</span>
        )}
      </span>
    </p>
  )
}
