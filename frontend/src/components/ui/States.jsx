import { RotateCw } from 'lucide-react'
import Button from './Button'
import Container from './Container'

export function Loading({ label = 'Loading' }) {
  return (
    <Container className="py-24" role="status" aria-live="polite">
      <span className="sr-only">{label}</span>
      <div className="max-w-2xl animate-pulse space-y-4" aria-hidden>
        <div className="h-3 w-24 rounded bg-raised" />
        <div className="h-9 w-4/5 rounded bg-raised" />
        <div className="h-4 w-full rounded bg-surface" />
        <div className="h-4 w-2/3 rounded bg-surface" />
      </div>
    </Container>
  )
}

export function ErrorState({ message, onRetry }) {
  return (
    <Container className="py-24" role="alert">
      <p className="eyebrow">Could not load</p>
      <p className="mt-3 max-w-md text-muted">{message}</p>
      {onRetry && (
        <Button variant="secondary" className="mt-6" onClick={onRetry}>
          <RotateCw size={15} aria-hidden /> Try again
        </Button>
      )}
    </Container>
  )
}

export function Empty({ children }) {
  return <p className="border-t border-line py-12 text-center text-muted">{children}</p>
}

/** Standard loading / error handling around a useResource result. */
export function Resource({ resource, children }) {
  if (resource.loading) return <Loading />
  if (resource.error) return <ErrorState message={resource.error.message} onRetry={resource.retry} />
  return children(resource.data)
}
