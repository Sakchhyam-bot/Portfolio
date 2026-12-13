/** Vertical list of dated entries (education and milestones). */
export default function Timeline({ entries }) {
  return (
    <ol className="border-l border-line">
      {entries.map((entry) => (
        <li key={entry.id} className="relative pb-8 pl-6 last:pb-0">
          <span className="absolute top-2 -left-[4.5px] size-2 rounded-full bg-line-strong" aria-hidden />
          {entry.period && <p className="eyebrow">{entry.period}</p>}
          <h3 className="mt-1 text-lg font-medium tracking-tight">{entry.title}</h3>
          {entry.organization && <p className="text-sm text-muted">{entry.organization}</p>}
          {entry.description && <p className="mt-2 max-w-xl text-muted">{entry.description}</p>}
        </li>
      ))}
    </ol>
  )
}
