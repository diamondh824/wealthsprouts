import Link from "next/link"
import { ArrowRight } from "lucide-react"

type Variant = "primary" | "gold" | "outline" | "outline-light" | "text" | "text-light"

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-heading text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"

const variants: Record<Variant, string> = {
  primary: "bg-navy px-5 py-3 text-paper hover:bg-blue",
  gold: "bg-gold px-5 py-3 text-navy hover:bg-cream",
  outline: "border border-navy/25 bg-paper px-5 py-3 text-navy hover:border-navy hover:bg-light-blue",
  "outline-light": "border border-paper/40 px-5 py-3 text-paper hover:border-paper hover:bg-paper/10",
  text: "text-blue underline-offset-4 hover:text-navy hover:underline",
  "text-light": "text-gold underline-offset-4 hover:text-cream hover:underline",
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
}: {
  href: string
  children: React.ReactNode
  variant?: Variant
  arrow?: boolean
  className?: string
}) {
  const isExternal = href.startsWith("http")
  const content = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden="true" className="size-4" />}
    </>
  )
  const classes = `${base} ${variants[variant]} ${className}`

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  )
}
