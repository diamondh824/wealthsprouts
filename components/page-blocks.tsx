import { ImageIcon } from "lucide-react"
import { Eyebrow } from "@/components/ui/section-heading"

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
  aside,
  tone = "white",
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  children?: React.ReactNode
  aside?: React.ReactNode
  tone?: "white" | "blue" | "cream"
}) {
  const bg = tone === "blue" ? "grid-paper-blue" : tone === "cream" ? "grid-paper-cream" : "grid-paper"
  return (
    <section className={`${bg} border-b border-border`}>
      <div
        className={`mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 ${aside ? "lg:grid-cols-[1.15fr_0.85fr] lg:items-center" : ""}`}
      >
        <div className="flex max-w-3xl flex-col gap-5">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="text-balance text-4xl font-extrabold leading-[1.08] md:text-5xl lg:text-6xl">{title}</h1>
          {subtitle && <p className="text-pretty font-heading text-xl font-medium text-blue md:text-2xl">{subtitle}</p>}
          {children}
        </div>
        {aside}
      </div>
    </section>
  )
}

export function CtaBand({
  title,
  copy,
  children,
}: {
  title: string
  copy?: string
  children: React.ReactNode
}) {
  return (
    <section className="grid-paper-navy">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-16 md:px-6 md:py-20 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-2xl flex-col gap-4">
          <h2 className="text-balance text-3xl font-bold leading-tight text-paper! md:text-4xl">{title}</h2>
          {copy && <p className="text-pretty text-lg text-light-blue">{copy}</p>}
        </div>
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
    </section>
  )
}

export function ArtPlaceholder({
  label,
  note,
  tone = "cream",
  className = "",
}: {
  label: string
  note: string
  tone?: "cream" | "blue"
  className?: string
}) {
  return (
    <div
      role="img"
      aria-label={`${label}: ${note}`}
      className={`${tone === "cream" ? "grid-paper-cream" : "grid-paper-blue"} flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-navy/25 p-8 text-center ${className}`}
    >
      <ImageIcon aria-hidden="true" className="size-8 text-blue" />
      <p className="font-heading text-lg font-bold text-navy">{label}</p>
      <p className="max-w-56 text-sm text-ink/75">{note}</p>
    </div>
  )
}

export function CheckList({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className={`flex items-start gap-3 ${light ? "text-light-blue" : "text-ink"}`}>
          <span
            aria-hidden="true"
            className={`mt-2 size-2 shrink-0 rotate-45 ${light ? "bg-gold" : "bg-blue"}`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
