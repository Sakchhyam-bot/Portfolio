import { ArrowLeft } from 'lucide-react'
import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import { useSeo } from '../hooks/useSeo'

export default function NotFound() {
  useSeo({ title: 'Page not found', noindex: true })
  return (
    <Container className="py-24 sm:py-32">
      <p className="eyebrow"><span className="text-accent">404</span> / Not found</p>
      <h1 className="title mt-4">This page does not exist.</h1>
      <p className="mt-4 max-w-md text-muted">The link may be out of date, or the address was mistyped.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/"><ArrowLeft size={16} aria-hidden /> Back to home</Button>
        <Button to="/projects" variant="secondary">Browse projects</Button>
      </div>
    </Container>
  )
}
