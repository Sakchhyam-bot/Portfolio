import { cx } from '../../utils/format'

/** Single-choice filter. `options` is [{ value, label, count }]. */
export default function FilterTabs({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cx(
              'inline-flex min-h-10 shrink-0 items-center gap-2 rounded-md border px-3.5 text-sm transition-colors',
              active ? 'border-ink bg-ink text-bg' : 'border-line text-muted hover:border-line-strong hover:text-ink',
            )}
          >
            {option.label}
            <span className={cx('font-mono text-xs', active ? 'opacity-70' : 'text-faint')}>{option.count}</span>
          </button>
        )
      })}
    </div>
  )
}
