import Image from "next/image"
import { ButtonLink } from "@/components/ui/button-link"
import { StatusBadge } from "@/components/ui/status-badge"
import { CheckList } from "@/components/page-blocks"

function CardImage({ src, alt, badge }: { src: string; alt: string; badge: React.ReactNode }) {
  return (
    <div className="relative">
      <Image
        src={src || "/placeholder.svg"}
        alt={alt}
        width={1200}
        height={900}
        sizes="(min-width: 1024px) 33vw, 100vw"
        className="aspect-[16/10] h-auto w-full object-cover"
      />
      <div className="absolute left-4 top-4">{badge}</div>
    </div>
  )
}

export function Offerings() {
  return (
    <section id="offerings" aria-labelledby="offerings-title" className="scroll-mt-24 bg-paper">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 md:px-6 md:py-24">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 id="offerings-title" className="text-balance text-3xl font-bold md:text-5xl">
            Three Connected Offerings
          </h2>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-ink/80">
            Each area builds on the others, from classroom concepts to real decisions about money and work.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <article className="flex flex-col overflow-hidden rounded-2xl bg-paper ring-1 ring-blue/20 shadow-sm shadow-navy/5">
            <CardImage
              src="/images/offering-math.png"
              alt="A student working through math problems with a calculator and notebook"
              badge={<StatusBadge tone="soon">Coming Soon</StatusBadge>}
            />
            <div className="flex flex-1 flex-col gap-5 p-6 md:p-7">
              <div className="flex flex-col gap-3">
                <p className="font-heading text-sm font-bold uppercase tracking-widest text-blue">
                  Math & Academic Learning
                </p>
                <h3 className="text-balance text-2xl font-bold leading-snug">
                  Build Skills. Understand the Numbers. Connect Learning to Real Life.
                </h3>
                <p className="text-pretty leading-relaxed">
                  Educational resources that help students strengthen their math skills and see how academic concepts
                  apply beyond the classroom.
                </p>
              </div>
              <div className="flex flex-col gap-3 border-t border-border pt-5">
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
            </div>
          </article>

          <article className="flex flex-col overflow-hidden rounded-2xl bg-navy text-light-blue shadow-lg shadow-navy/20">
            <CardImage
              src="/images/offering-financial.png"
              alt="A young adult reviewing a paystub with a workforce coach"
              badge={<StatusBadge tone="development">Program in Development {"\u2014"} Future Launch</StatusBadge>}
            />
            <div className="flex flex-1 flex-col gap-5 p-6 md:p-7">
              <div className="flex flex-col gap-3">
                <p className="font-heading text-sm font-bold uppercase tracking-widest text-gold">
                  Financial & Workforce Readiness
                </p>
                <h3 className="text-balance text-2xl font-bold leading-snug text-paper!">
                  Go Beyond Financial Education. Put Knowledge Into Action.
                </h3>
                <p className="text-pretty leading-relaxed">
                  Young people need more than information about money. They need opportunities, guidance, and practical
                  support to take meaningful steps toward financial independence and workforce readiness.
                </p>
              </div>
              <div className="flex flex-col gap-3 border-t border-paper/15 pt-5">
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
            </div>
          </article>

          <article className="flex flex-col overflow-hidden rounded-2xl bg-cream ring-1 ring-gold/60 shadow-sm shadow-navy/5">
            <CardImage
              src="/images/offering-younger.png"
              alt="Two young children reading a picture book beside a coin savings jar"
              badge={<StatusBadge tone="development">Resources in Development</StatusBadge>}
            />
            <div className="flex flex-1 flex-col gap-5 p-6 md:p-7">
              <div className="flex flex-col gap-3">
                <p className="font-heading text-sm font-bold uppercase tracking-widest text-blue">
                  Younger Learner Resources
                </p>
                <h3 className="text-balance text-2xl font-bold leading-snug">
                  Introducing Important Ideas Through Stories, Characters & Activities.
                </h3>
                <p className="text-pretty leading-relaxed">
                  Educational books, original characters, and engaging activities that introduce younger learners to
                  money concepts, everyday decisions, and foundational life skills.
                </p>
              </div>
              <div className="flex flex-col gap-3 border-t border-gold/50 pt-5">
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
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
