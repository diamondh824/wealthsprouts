export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 font-heading text-xs font-bold uppercase tracking-widest ${light ? "text-gold" : "text-blue"}`}
    >
      <span aria-hidden="true" className={`h-px w-8 ${light ? "bg-gold" : "bg-blue"}`} />
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  light = false,
  id,
  align = "left",
}: {
  eyebrow?: string
  title: string
  intro?: React.ReactNode
  light?: boolean
  id?: string
  align?: "left" | "center"
}) {
  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${align === "center" ? "mx-auto items-center text-center" : ""}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className={`text-balance text-3xl font-bold leading-tight md:text-4xl ${light ? "text-paper!" : ""}`}
      >
        {title}
      </h2>
      {intro && (
        <div className={`flex flex-col gap-3 text-pretty text-lg ${light ? "text-light-blue" : "text-ink/85"}`}>
          {intro}
        </div>
      )}
    </div>
  )
}
