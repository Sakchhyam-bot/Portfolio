import { cx } from '../../utils/format'

/** Inline list of technologies or skills. */
export default function Tags({ items = [], limit, className }) {
  const shown = limit ? items.slice(0, limit) : items
  const hidden = items.length - shown.length
  return (
    <ul className={cx('flex flex-wrap gap-1.5', className)}>
      {shown.map((item) => (
        <li key={item} className="rounded border border-line px-2 py-0.5 font-mono text-xs text-muted">
          {item}
        </li>
      ))}
      {hidden > 0 && <li className="px-1 py-0.5 font-mono text-xs text-faint">+{hidden}</li>}
    </ul>
  )
}
