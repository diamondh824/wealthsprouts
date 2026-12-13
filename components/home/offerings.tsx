import { ButtonLink } from "@/components/ui/button-link"
import { StatusBadge } from "@/components/ui/status-badge"
import { CheckList } from "@/components/page-blocks"

export function Offerings() {
  return (
    <section id="offerings" aria-labelledby="offerings-title" className="scroll-mt-24 bg-paper">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-14 md:px-6 md:py-16">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <h2 id="offerings-title" className="text-3xl font-bold md:text-4xl">
            Three Connected Offerings
          </h2>
          <p className="max-w-md text-ink/80">
            Each area builds on the others, from classroom concepts to real decisions about money and work.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <article className="grid-paper-blue flex flex-col gap-5 rounded-xl border border-blue/25 p-6 md:p-7">
            <div className="flex items-center justify-between">
              <span className="font-heading text-5xl font-extrabold text-blue">01</span>
              <StatusBadge tone="soon">Coming Soon</StatusBadge>
            </div>
            <div className="flex flex-col gap-3">
              <p className="font-heading text-sm font-bold uppercase tracking-widest text-navy">
                Math & Academic Learning
              </p>
              <h3 className="text-balance text-2xl font-bold leading-snug">
                Build Skills. Understand the Numbers. Connect Learning to Real Life.
              </h3>
              <p className="text-pretty">
                Educational resources that help students strengthen their math skills and see how academic concepts
                apply beyond the classroom.
              </p>
            </div>
            <div className="flex flex-col gap-3 rounded-lg bg-paper/80 p-4">
              <p className="text-sm font-bold text-navy">{"What you'll find"}</p>
              <CheckList
                items={[
                  "Grade-Level Math Reference Guides",
                  "The Math Behind the Money Video Series",
                  "Downloadable Math Learning Resources",
                  "Curated Academic Support & Learning Websites",
                ]}
              />
            </div>
            <ButtonLink href="/math-academic-learning" arrow className="mt-auto">
              Explore Math & Academic Learning
            </ButtonLink>
          </article>

          <article className="grid-paper-navy flex flex-col gap-5 rounded-xl p-6 text-light-blue md:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="font-heading text-5xl font-extrabold text-gold">02</span>
              <StatusBadge tone="development">Program in Development {"\u2014"} Future Launch</StatusBadge>
            </div>
            <div className="flex flex-col gap-3">
              <p className="font-heading text-sm font-bold uppercase tracking-widest text-gold">
                Financial & Workforce Readiness
              </p>
              <h3 className="text-balance text-2xl font-bold leading-snug text-paper!">
                Go Beyond Financial Education. Put Knowledge Into Action.
              </h3>
              <p className="text-pretty">
                Young people need more than information about money. They need opportunities, guidance, and practical
                support to take meaningful steps toward financial independence and workforce readiness.
              </p>
            </div>
            <div className="flex flex-col gap-3 rounded-lg bg-paper/5 p-4 ring-1 ring-paper/15">
              <p className="text-sm font-bold text-paper">What participants will work toward</p>
              <CheckList
                light
                items={[
                  "Opening and establishing financial accounts.",
                  "Setting savings goals and building actual savings.",
                  "Understanding credit and developing credit-building plans when eligible.",
                  "Learning about investing and beginning to participate when appropriate and eligible.",
                  "Understanding paychecks, taxes, and employee benefits.",
                  "Preparing for employment and workplace responsibilities.",
                ]}
              />
            </div>
            <div className="mt-auto flex flex-col gap-3">
              <ButtonLink href="/financial-workforce-readiness" variant="gold" arrow>
                Explore Financial & Workforce Readiness
              </ButtonLink>
              <ButtonLink href="/financial-workforce-readiness#interest-form" variant="text-light">
                Join the Program Interest List
              </ButtonLink>
            </div>
          </article>

          <article className="grid-paper-cream flex flex-col gap-5 rounded-xl border border-gold p-6 md:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="font-heading text-5xl font-extrabold text-navy">03</span>
              <StatusBadge tone="development">Resources in Development</StatusBadge>
            </div>
            <div className="flex flex-col gap-3">
              <p className="font-heading text-sm font-bold uppercase tracking-widest text-blue">
                Younger Learner Resources
              </p>
              <h3 className="text-balance text-2xl font-bold leading-snug">
                Introducing Important Ideas Through Stories, Characters & Activities.
              </h3>
              <p className="text-pretty">
                Educational books, original characters, and engaging activities that introduce younger learners to
                money concepts, everyday decisions, and foundational life skills.
              </p>
            </div>
            <div className="flex flex-col gap-3 rounded-lg bg-paper/80 p-4">
              <p className="text-sm font-bold text-navy">Featured projects</p>
              <CheckList
                items={["Bayou Book", "Money Maggie", "Age-appropriate money activities and learning resources."]}
              />
            </div>
            <div className="mt-auto flex flex-col gap-3">
              <ButtonLink href="/younger-learner-resources" arrow>
                Explore Younger Learner Resources
              </ButtonLink>
              <ButtonLink href="/younger-learner-resources#updates" variant="text">
                Get Project Updates
              </ButtonLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
