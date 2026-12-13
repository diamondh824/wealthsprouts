type Tone = "development" | "soon" | "future" | "available"

const tones: Record<Tone, string> = {
  development: "bg-gold text-navy",
  soon: "bg-light-blue text-navy ring-1 ring-inset ring-blue/30",
  future: "bg-paper text-navy ring-1 ring-inset ring-navy/30",
  available: "bg-blue text-paper",
}

export function StatusBadge({ children, tone = "development" }: { children: React.ReactNode; tone?: Tone }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider ${tones[tone]}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      <span>
        <span className="sr-only">Status: </span>
        {children}
      </span>
    </span>
  )
}
