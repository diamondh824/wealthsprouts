import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"
import { StatusBadge } from "@/components/ui/status-badge"
import type { Resource } from "@/lib/resources"

export function ResourceCard({ resource, showCategory = false }: { resource: Resource; showCategory?: boolean }) {
  const linkClass =
    "mt-auto inline-flex items-center gap-1.5 font-heading text-sm font-bold text-blue underline-offset-4 hover:text-navy hover:underline"

  return (
    <article className="flex h-full flex-col gap-3 rounded-lg border border-border bg-paper p-5">
      <div className="flex flex-wrap items-center gap-2">
        {resource.status ? (
          <StatusBadge tone={resource.status === "Coming Soon" ? "soon" : "development"}>{resource.status}</StatusBadge>
        ) : (
          <span className="font-heading text-xs font-bold uppercase tracking-wider text-ink/60">
            Third-party resource
          </span>
        )}
        {resource.cost && (
          <span className="rounded-full bg-cream px-2.5 py-0.5 text-xs font-bold text-navy ring-1 ring-inset ring-gold">
            {resource.cost}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-bold leading-snug">{resource.title}</h3>
        {resource.provider !== resource.title && <p className="text-sm text-ink/70">{resource.provider}</p>}
      </div>
      <p className="text-pretty text-sm">{resource.description}</p>
      <dl className="flex flex-col gap-1 text-sm">
        {resource.audience && (
          <div className="flex gap-1.5">
            <dt className="font-bold text-navy">Audience:</dt>
            <dd>{resource.audience}</dd>
          </div>
        )}
        {showCategory && (
          <div className="flex gap-1.5">
            <dt className="font-bold text-navy">Category:</dt>
            <dd>{resource.hub.join(", ")}</dd>
          </div>
        )}
      </dl>
      {resource.external ? (
        <a href={resource.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Visit website
          <ExternalLink aria-hidden="true" className="size-4" />
          <span className="sr-only">for {resource.title} (opens in a new tab)</span>
        </a>
      ) : (
        <Link href={resource.href} className={linkClass}>
          See details
          <ArrowRight aria-hidden="true" className="size-4" />
          <span className="sr-only">about {resource.title}</span>
        </Link>
      )}
    </article>
  )
}

export function ThirdPartyNotice({ className = "" }: { className?: string }) {
  return (
    <p className={`rounded-md border border-gold bg-cream p-4 text-sm text-ink ${className}`}>
      <strong className="text-navy">About third-party resources:</strong> Listed external resources are independently
      operated. The Earning Curve is not affiliated with these providers, does not endorse or guarantee their services,
      and their availability, pricing, and services may change.
    </p>
  )
}
