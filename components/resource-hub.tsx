"use client"

import { useMemo, useState } from "react"
import { Search } from "lucide-react"
import { ResourceCard } from "@/components/resource-card"
import { hubCategories, resources, type HubCategory } from "@/lib/resources"

export function ResourceHub() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<HubCategory | "All">("All")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return resources.filter((r) => {
      if (category !== "All" && !r.hub.includes(category)) return false
      if (!q) return true
      return [r.title, r.provider, r.description, r.audience ?? "", ...r.hub].join(" ").toLowerCase().includes(q)
    })
  }, [query, category])

  const grouped = hubCategories
    .filter((c) => category === "All" || c === category)
    .map((c) => ({ category: c, items: filtered.filter((r) => r.hub.includes(c)) }))
    .filter((g) => g.items.length > 0)

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-paper p-4 md:p-5">
        <label htmlFor="resource-search" className="text-sm font-bold text-navy">
          Search resources
        </label>
        <div className="relative">
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink/50" />
          <input
            id="resource-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try tutoring, credit, or careers"
            className="w-full rounded-md border border-navy/25 bg-paper py-2.5 pr-3 pl-9 text-ink focus:border-blue focus:outline-2 focus:outline-blue/30"
          />
        </div>
        <fieldset>
          <legend className="mb-2 text-sm font-bold text-navy">Filter by category</legend>
          <div className="flex flex-wrap gap-2">
            {(["All", ...hubCategories] as const).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-bold transition-colors ${
                  category === c ? "bg-navy text-paper" : "bg-light-blue text-navy hover:bg-sky/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <p aria-live="polite" className="text-sm text-ink/75">
        Showing {filtered.length} {filtered.length === 1 ? "resource" : "resources"}
      </p>

      {grouped.length === 0 ? (
        <div className="rounded-lg border border-dashed border-navy/25 p-8 text-center">
          <p className="font-heading text-lg font-bold text-navy">No resources match your search.</p>
          <p className="mt-1 text-sm">Try a different word or choose another category.</p>
        </div>
      ) : (
        grouped.map((g) => (
          <section key={g.category} aria-labelledby={`cat-${g.category}`} className="flex flex-col gap-4">
            <h2 id={`cat-${g.category}`} className="border-b border-border pb-2 text-2xl font-bold">
              {g.category}
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((r) => (
                <li key={r.title}>
                  <ResourceCard resource={r} />
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  )
}
