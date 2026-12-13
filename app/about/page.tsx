import type { Metadata } from "next"
import { ButtonLink } from "@/components/ui/button-link"
import { SectionHeading } from "@/components/ui/section-heading"
import { ArtPlaceholder, CtaBand, PageHero } from "@/components/page-blocks"
import { CurveGraph } from "@/components/curve-graph"

export const metadata: Metadata = {
  title: "About",
  description:
    "The story of The Earning Curve Educational Services, founded by Diamond Holliday, and its mission to connect learning with real life.",
}

const areas = [
  {
    title: "Math & Academic Learning",
    copy: "Strengthening academic skills and connecting classroom concepts to everyday situations.",
    href: "/math-academic-learning",
    className: "grid-paper-blue border border-blue/20",
    light: false,
  },
  {
    title: "Financial & Workforce Readiness",
    copy: "Helping young people move beyond financial knowledge toward meaningful action, stronger financial foundations, and workplace preparation.",
    href: "/financial-workforce-readiness",
    className: "grid-paper-navy text-light-blue",
    light: true,
  },
  {
    title: "Younger Learner Resources",
    copy: "Introducing important concepts through books, characters, activities, and age-appropriate educational experiences.",
    href: "/younger-learner-resources",
    className: "grid-paper-cream border border-gold",
    light: false,
  },
]

const approach = [
  { name: "LEARN", copy: "Build knowledge and understanding." },
  { name: "EARN", copy: "Understand income, money decisions, and opportunities." },
  { name: "LEAD", copy: "Apply knowledge, make informed decisions, and prepare for the future." },
]

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About The Earning Curve" title="Preparing Young People for More Than What's Next.">
        <p className="max-w-2xl text-pretty text-lg text-ink/90">
          The Earning Curve connects academic learning, financial education, and workforce readiness to the decisions,
          opportunities, and responsibilities young people encounter as they grow.
        </p>
      </PageHero>

      <section aria-labelledby="story-title" className="bg-paper">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-2 lg:gap-16">
          <SectionHeading id="story-title" eyebrow="Our Story" title="An Educational Mission With a Bigger Vision." />
          <div className="flex flex-col gap-5 text-lg text-ink/90">
            <p className="text-pretty">
              The Earning Curve, officially The Earning Curve Educational Services, was founded by Diamond Holliday.
            </p>
            <div className="flex items-center gap-4 rounded-lg bg-light-blue p-4">
              <span className="font-heading text-3xl font-extrabold text-blue">2021</span>
              <p className="text-base">The journey began with Lesson Learned Tutoring.</p>
            </div>
            <p className="text-pretty">
              The organization grew from Lesson Learned Tutoring, an educational service that began in 2021. Through
              years of educational experience and work in financial education, Diamond recognized an opportunity to
              connect academic learning with the practical knowledge young people need to navigate money, employment,
              and adulthood.
            </p>
            <p className="text-pretty">
              The result is The Earning Curve: an educational organization designed to help young people learn more
              than concepts. It aims to help them understand how those concepts apply to real decisions and
              opportunities.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="founder-title" className="grid-paper-cream border-y border-gold/50">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <ArtPlaceholder
            label="Founder photograph"
            note="A professional photograph of Diamond Holliday will appear here."
            tone="blue"
            className="aspect-[4/5] w-full max-w-sm justify-self-center"
          />
          <div className="flex flex-col gap-5">
            <SectionHeading id="founder-title" eyebrow="Meet the Founder" title="Meet Diamond Holliday" />
            <div className="flex flex-col gap-4 text-lg text-ink/90">
              <p className="text-pretty">
                Diamond Holliday is an educator and financial professional with experience in academic support,
                financial education, and financial planning.
              </p>
              <p className="text-pretty">
                Her work across education and financial services helped shape the vision for The Earning Curve:
                creating educational experiences that connect what young people learn to what they will eventually need
                to do.
              </p>
              <p className="text-pretty">
                She believes young people deserve access to practical education that prepares them to make informed
                decisions, develop useful skills, and build stronger foundations for their futures.
              </p>
              <p className="text-pretty font-heading font-semibold text-navy">
                Based in Louisiana, The Earning Curve has a vision that extends beyond geographic boundaries.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="purpose-title" className="bg-paper">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-2 lg:gap-16">
          <SectionHeading id="purpose-title" eyebrow="Our Purpose" title="Why The Earning Curve Exists" />
          <div className="flex flex-col gap-5 text-lg text-ink/90">
            <p className="text-pretty">
              Young people are expected to make increasingly important decisions about money, work, independence, and
              their futures. Yet many do not have meaningful opportunities to explore and practice those skills before
              they are responsible for them.
            </p>
            <p className="text-pretty border-l-4 border-gold pl-4 font-heading text-xl font-semibold text-navy">
              The Earning Curve exists to help close that gap through educational content, learning resources, and
              practical experiences that connect learning with real life.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="areas-title" className="bg-paper pb-14 md:pb-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 md:px-6">
          <SectionHeading id="areas-title" eyebrow="Our Three Areas of Focus" title="Three Connected Areas, One Mission." />
          <ul className="grid gap-4 lg:grid-cols-3">
            {areas.map((a) => (
              <li key={a.title} className={`flex flex-col gap-4 rounded-xl p-6 md:p-8 ${a.className}`}>
                <h3 className={`text-2xl font-bold ${a.light ? "text-paper!" : ""}`}>{a.title}</h3>
                <p className="text-pretty">{a.copy}</p>
                <ButtonLink href={a.href} variant={a.light ? "text-light" : "text"} arrow className="mt-auto justify-start">
                  Explore {a.title}
                </ButtonLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="grid-paper-blue border-y border-blue/20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-8">
            <SectionHeading id="approach-title" eyebrow="Our Approach" title="Learn. Earn. Lead." />
            <ol className="flex flex-col gap-4">
              {approach.map((s, i) => (
                <li key={s.name} className="flex items-start gap-4 rounded-lg bg-paper p-5 ring-1 ring-border">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy font-heading font-bold text-gold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-extrabold tracking-wide">{s.name}</h3>
                    <p>{s.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid-paper rounded-xl border border-border bg-paper p-4">
            <CurveGraph />
          </div>
        </div>
      </section>

      <CtaBand title="Let's Prepare the Next Generation Together.">
        <ButtonLink href="/#offerings" variant="gold" arrow>
          Explore Our Offerings
        </ButtonLink>
        <ButtonLink href="/partnerships" variant="outline-light">
          Partnership Opportunities
        </ButtonLink>
      </CtaBand>
    </>
  )
}
