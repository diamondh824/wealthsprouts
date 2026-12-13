import Image from "next/image"
import { Play } from "lucide-react"
import { ButtonLink } from "@/components/ui/button-link"
import { SectionHeading } from "@/components/ui/section-heading"
import { StatusBadge } from "@/components/ui/status-badge"
import { ImpactGoalsGrid } from "@/components/impact-goals"
import { mathTopics } from "@/lib/math-topics"

export function WhySection() {
  return (
    <section aria-labelledby="why-title" className="bg-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 md:px-6 md:pb-24 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Image
          src="/images/why-students.png"
          alt="High school students discussing a savings chart around a classroom laptop"
          width={960}
          height={1200}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="aspect-[4/3] h-auto w-full rounded-3xl object-cover lg:aspect-[4/5]"
        />
        <div className="flex flex-col gap-6">
          <SectionHeading
            id="why-title"
            eyebrow="Why The Earning Curve?"
            title="Learning Something Is One Thing. Knowing How to Use It Is Another."
          />
          <div className="flex flex-col gap-5 text-lg leading-relaxed text-ink/90">
            <p className="text-pretty">
              Young people encounter important decisions about school, money, employment, and independence long before
              they feel fully prepared to navigate them.
            </p>
            <p className="text-pretty">
              The Earning Curve connects academic learning to real-world situations and brings financial and workforce
              education beyond basic awareness.
            </p>
          </div>
          <div className="flex flex-col gap-4 pt-2">
            <span aria-hidden="true" className="h-1 w-14 rounded-full bg-gold" />
            <p className="text-pretty font-heading text-xl font-semibold leading-snug text-navy md:text-2xl">
              We believe young people deserve opportunities to understand concepts, practice skills, make informed
              decisions, and take meaningful steps toward their goals.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function MathBehindMoney() {
  return (
    <section aria-labelledby="mbm-title" className="grid-paper border-y border-border bg-paper">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-16 md:px-6 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div className="flex flex-col gap-6">
            <SectionHeading
              id="mbm-title"
              eyebrow="The Math Behind the Money"
              title="Math Is Everywhere. Let's Make It Make Sense."
              intro={
                <>
                  <p>
                    From understanding a paycheck to comparing the cost of a car, math plays a role in everyday
                    financial decisions.
                  </p>
                  <p>
                    The Math Behind the Money is an educational video series that explores the numbers behind real-life
                    situations through approachable explanations, worked examples, and practical applications.
                  </p>
                </>
              }
            />
            <div>
              <ButtonLink href="/math-academic-learning#math-behind-the-money" arrow>
                Explore Math & Academic Learning
              </ButtonLink>
            </div>
          </div>

          <figure className="flex flex-col gap-3">
            <div className="relative overflow-hidden rounded-3xl bg-navy shadow-xl shadow-navy/15">
              <Image
                src="/images/math-video-preview.png"
                alt="Preview of The Math Behind the Money: an educator explaining paycheck and car-cost math at a whiteboard"
                width={1600}
                height={900}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="aspect-video h-auto w-full object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-navy/15">
                <span className="flex size-16 items-center justify-center rounded-full bg-paper/95 text-navy shadow-lg md:size-20">
                  <Play className="size-7 translate-x-0.5 fill-current md:size-8" />
                </span>
              </div>
              <div className="absolute left-4 top-4">
                <StatusBadge tone="soon">Coming Soon</StatusBadge>
              </div>
            </div>
            <figcaption className="text-sm text-ink/70">Video series preview. Episodes are in production.</figcaption>
          </figure>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {mathTopics.map(({ short, icon: Icon }) => (
            <li key={short} className="flex items-center gap-3 rounded-xl bg-paper p-4 ring-1 ring-border">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-light-blue text-blue">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <span className="font-heading text-sm font-bold leading-tight text-navy md:text-base">{short}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function ImpactSection() {
  return (
    <section aria-labelledby="impact-title" className="bg-light-blue">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 md:px-6 md:py-24">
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
    <section aria-labelledby="partner-title" className="bg-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div className="flex flex-col gap-6">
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
          <div>
            <ButtonLink href="/partnerships" arrow>
              Explore Partnership Opportunities
            </ButtonLink>
          </div>
        </div>
        <Image
          src="/images/partners.png"
          alt="Community and school partners planning together at a table"
          width={1200}
          height={800}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="aspect-[3/2] h-auto w-full rounded-3xl object-cover"
        />
      </div>
    </section>
  )
}
