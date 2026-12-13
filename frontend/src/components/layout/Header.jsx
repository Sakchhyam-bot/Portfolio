import { AnimatePresence, m } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { NAV, SITE } from '../../data/site'
import { useTheme } from '../../hooks/useTheme'
import { cx } from '../../utils/format'
import Container from '../ui/Container'

const iconButton = 'inline-flex size-11 items-center justify-center rounded-md text-muted transition-colors hover:text-ink'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { theme, toggle } = useTheme()

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" onClick={() => setOpen(false)} className="flex min-h-11 items-center gap-2.5 font-medium tracking-tight" aria-label={`${SITE.name}, home`}>
          <span className="font-mono text-sm text-accent" aria-hidden>SR</span>
          <span className="hidden min-[400px]:inline">{SITE.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    cx('inline-flex min-h-11 items-center px-3 text-sm transition-colors', isActive ? 'text-ink' : 'text-muted hover:text-ink')
                  }
                >
                  {({ isActive }) => (
                    <span className={cx('border-b py-1', isActive ? 'border-accent' : 'border-transparent')}>{item.label}</span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center">
          <button type="button" onClick={toggle} className={iconButton} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className={cx(iconButton, 'lg:hidden')}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-bg lg:hidden"
          >
            <Container as="ul" className="py-4">
              {[{ to: '/', label: 'Home' }, ...NAV].map((item, index) => (
                <li key={item.to} className="border-b border-line">
                  <NavLink
                    to={item.to}
                    end
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cx('flex min-h-14 items-baseline gap-4 py-3.5 text-2xl font-medium tracking-tight', isActive ? 'text-accent' : 'text-ink')
                    }
                  >
                    <span className="font-mono text-xs text-faint">{String(index).padStart(2, '0')}</span>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </Container>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
