import { impactGoals } from "@/lib/impact-goals"

export function ImpactGoalsGrid() {
  return (
    <div className="flex flex-col gap-6">
      <ul className="grid gap-4 md:grid-cols-2">
        {impactGoals.map((goal) => (
          <li key={goal.title} className="flex flex-col gap-4 rounded-xl border border-border bg-paper p-6 md:p-7">
            <div className="flex flex-col gap-1 border-b border-dashed border-navy/20 pb-4">
              <p className="font-heading text-4xl font-extrabold tracking-tight text-blue md:text-5xl">{goal.figure}</p>
              <h3 className="text-xl font-bold">{goal.title}</h3>
            </div>
            {goal.body.map((p) => (
              <p key={p} className="text-pretty text-ink/90">
                {p}
              </p>
            ))}
            <div className="mt-auto rounded-md bg-light-blue p-4">
              <p className="font-heading text-xs font-bold uppercase tracking-widest text-navy">How we measure it</p>
              <p className="mt-1 text-sm text-ink">{goal.measurement}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="text-sm text-ink/75">
        These are organizational impact goals for 2030, not guaranteed individual outcomes.
      </p>
    </div>
  )
}
