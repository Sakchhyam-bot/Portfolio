import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE } from '../data/site'

function setMeta(selector, attribute, value) {
  const element = document.head.querySelector(selector)
  if (element) element.setAttribute(attribute, value)
}

/** Per-route title, description, canonical URL and social tags. */
export function useSeo({ title, description = SITE.description, noindex = false } = {}) {
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} | Backend-focused developer in Kathmandu`
    const url = `${SITE.url}${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`

    document.title = fullTitle
    setMeta('meta[name="description"]', 'content', description)
    setMeta('link[rel="canonical"]', 'href', url)
    setMeta('meta[property="og:title"]', 'content', fullTitle)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[name="twitter:title"]', 'content', fullTitle)
    setMeta('meta[name="twitter:description"]', 'content', description)

    let robots = document.head.querySelector('meta[name="robots"]')
    if (noindex && !robots) {
      robots = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' })
      document.head.append(robots)
    } else if (!noindex && robots) {
      robots.remove()
    }
  }, [title, description, noindex, pathname])
}
