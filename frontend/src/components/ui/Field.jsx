import { useId } from 'react'
import { cx } from '../../utils/format'

const control =
  'w-full rounded-md border bg-transparent px-3.5 py-3 text-base text-ink placeholder:text-faint transition-colors focus:border-ink focus:outline-none'

/** Labelled input or textarea with an accessible error message. */
export default function Field({ label, error, multiline = false, className, ...props }) {
  const id = useId()
  const Control = multiline ? 'textarea' : 'input'
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">{label}</label>
      <Control
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cx(control, multiline && 'min-h-40 resize-y', error ? 'border-danger' : 'border-line hover:border-line-strong')}
        {...props}
      />
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">{error}</p>}
    </div>
  )
}
