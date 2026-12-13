/** Two-column block: a label on the left, content on the right. Stacks on mobile. */
export default function Split({ label, children }) {
  return (
    <section className="grid gap-x-10 gap-y-4 border-t border-line py-10 sm:py-14 md:grid-cols-[12rem_minmax(0,1fr)]">
      <h2 className="eyebrow md:pt-1.5">{label}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}
