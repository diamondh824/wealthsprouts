import { ButtonLink } from "@/components/ui/button-link"
import { SectionHeading } from "@/components/ui/section-heading"
import { ImpactGoalsGrid } from "@/components/impact-goals"
import { mathTopics } from "@/lib/math-topics"

export function WhySection() {
  return (
    <section aria-labelledby="why-title" className="grid-paper-cream border-y border-gold/50">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-2 lg:gap-16">
        <SectionHeading
          id="why-title"
          eyebrow="Why The Earning Curve?"
          title="Learning Something Is One Thing. Knowing How to Use It Is Another."
        />
        <div className="flex flex-col gap-5 text-lg text-ink/90">
          <p className="text-pretty">
            Young people encounter important decisions about school, money, employment, and independence long before
            they feel fully prepared to navigate them.
          </p>
          <p className="text-pretty">
            The Earning Curve connects academic learning to real-world situations and brings financial and workforce
            education beyond basic awareness.
          </p>
          <p className="text-pretty rounded-lg bg-paper p-5 font-heading text-xl font-semibold text-navy">
            We believe young people deserve opportunities to understand concepts, practice skills, make informed
            decisions, and take meaningful steps toward their goals.
          </p>
        </div>
      </div>
    </section>
  )
}

export function MathBehindMoney() {
  return (
    <section aria-labelledby="mbm-title" className="bg-paper">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 md:px-6 md:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="mbm-title"
            eyebrow="The Math Behind the Money"
            title="Math Is Everywhere. Let's Make It Make Sense."
            intro={
              <>
                <p>From understanding a paycheck to comparing the cost of a car, math plays a role in everyday financial decisions.</p>
                <p>
                  The Math Behind the Money is an educational video series that explores the numbers behind real-life
                  situations through approachable explanations, worked examples, and practical applications.
                </p>
              </>
            }
          />
          <ButtonLink href="/math-academic-learning#math-behind-the-money" arrow className="shrink-0">
            Explore Math & Academic Learning
          </ButtonLink>
        </div>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
          {mathTopics.map(({ short, icon: Icon }) => (
            <li key={short} className="flex items-center gap-3 bg-paper p-4 md:p-6">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-light-blue text-blue md:size-12">
                <Icon aria-hidden="true" className="size-5 md:size-6" />
              </span>
              <span className="font-heading font-bold text-navy md:text-lg">{short}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function ImpactSection() {
  return (
    <section aria-labelledby="impact-title" className="grid-paper-blue border-y border-blue/20">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 md:px-6 md:py-20">
        <SectionHeading
          id="impact-title"
          eyebrow="Our 2030 Impact Goals"
          title="More Than Information. Measurable Progress."
          intro={
            <p>
              Our long-term vision is to help young people move from learning financial concepts to taking meaningful
              steps toward stronger financial foundations and workforce preparation.
            </p>
          }
        />
        <ImpactGoalsGrid />
        <div>
          <ButtonLink href="/financial-workforce-readiness" arrow>
            Learn About Our Financial & Workforce Readiness Approach
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

export function PartnershipsTeaser() {
  return (
    <section aria-labelledby="partner-title" className="bg-paper">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 md:px-6 md:py-20 lg:flex-row lg:items-center lg:justify-between">
        <SectionHeading
          id="partner-title"
          eyebrow="Partnerships"
          title="Help Prepare the Next Generation."
          intro={
            <p>
              We welcome opportunities to work with schools, youth-serving organizations, community groups, churches,
              workforce development organizations, and other partners interested in expanding access to meaningful
              educational experiences.
            </p>
          }
        />
        <ButtonLink href="/partnerships" variant="gold" arrow className="shrink-0">
          Explore Partnership Opportunities
        </ButtonLink>
      </div>
    </section>
  )
}
