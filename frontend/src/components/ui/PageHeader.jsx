import Container from './Container'

/** Shared top block of every inner page. */
export default function PageHeader({ eyebrow, title, children }) {
  return (
    <Container as="header" className="pt-14 pb-10 sm:pt-20 sm:pb-14">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="title mt-4 max-w-3xl">{title}</h1>
      {children && <div className="mt-5 max-w-2xl text-lg text-muted">{children}</div>}
    </Container>
  )
}
