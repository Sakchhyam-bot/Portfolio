import { Link } from 'react-router-dom'
import { cx } from '../../utils/format'

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60'

const variants = {
  primary: 'bg-ink text-bg hover:bg-accent',
  secondary: 'border border-line-strong text-ink hover:border-ink',
  ghost: 'px-3 text-muted hover:text-ink',
}

/** Renders a router link (`to`), an anchor (`href`) or a button. */
export default function Button({ variant = 'primary', to, href, className, children, ...props }) {
  const classes = cx(base, variants[variant], className)
  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a href={href} className={classes} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} {...props}>
        {children}
      </a>
    )
  }
  return <button type="button" className={classes} {...props}>{children}</button>
}
