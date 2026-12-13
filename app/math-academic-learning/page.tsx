import type { Metadata } from "next"
import { BookOpenCheck, FileDown, Lightbulb, PlayCircle } from "lucide-react"
import { ButtonLink } from "@/components/ui/button-link"
import { StatusBadge } from "@/components/ui/status-badge"
import { SectionHeading } from "@/components/ui/section-heading"
import { CtaBand, PageHero } from "@/components/page-blocks"
import { ResourceCard, ThirdPartyNotice } from "@/components/resource-card"
import { mathTopics, realWorldExamples } from "@/lib/math-topics"
import { directoryGroups, resources } from "@/lib/resources"

export const metadata: Metadata = {
  title: "Math & Academic Learning",
  description:
    "Grade-level math reference guides, The Math Behind the Money video series, downloadable learning resources, and curated academic support.",
}

const jumpLinks = [
  { href: "#reference-guides", label: "Math Reference Guides", icon: BookOpenCheck },
  { href: "#math-behind-the-money", label: "The Math Behind the Money", icon: PlayCircle },
  { href: "#downloadable-resources", label: "Downloadable Resources", icon: FileDown },
  { href: "#academic-support", label: "Curated Academic Support", icon: Lightbulb },
]

export default function MathPage() {
  return (
    <>
      <PageHero
        eyebrow="Offering 01"
        title="Math & Academic Learning"
        subtitle="Helping students strengthen academic skills, understand important concepts, and connect learning to real-life situations."
        tone="blue"
        aside={
          <nav aria-label="On this page" className="rounded-xl border border-border bg-paper p-5">
            <p className="mb-3 font-heading text-xs font-bold uppercase tracking-widest text-blue">
              Four resource categories
            </p>
            <ul className="flex flex-col">
              {jumpLinks.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="flex items-center gap-3 border-b border-dashed border-navy/15 py-3 font-bold text-navy last:border-0 hover:text-blue"
                  >
                    <Icon aria-hidden="true" className="size-5 text-blue" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      >
        <p className="text-pretty text-lg text-ink/90">
          Math is more than numbers on a page. It helps students interpret information, solve problems, compare
          options, and make informed decisions.
        </p>
        <p className="text-pretty text-lg text-ink/90">
          Through educational videos, reference guides, downloadable resources, and curated academic support, The
          Earning Curve makes learning more approachable and relevant.
        </p>
      </PageHero>

      <section id="reference-guides" aria-labelledby="guides-title" className="scroll-mt-24 bg-paper">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div className="flex flex-col gap-6">
            <StatusBadge>In Development</StatusBadge>
            <SectionHeading
              id="guides-title"
              eyebrow="Grade-Level Math Reference Guides"
              title="Math Reference Guides That Make the Concepts Easier to Understand."
              intro={
                <>
                  <p>
                    Our planned grade-level math reference guides are designed to help students review important
                    concepts, understand mathematical processes, and have useful learning references they can return
                    to when needed.
                  </p>
                  <p>
                    Guides will be organized by grade level and include relevant math topics, explanations, visual
                    references, and examples.
                  </p>
                </>
              }
            />
            <div>
              <ButtonLink href="/contact" arrow>
                Get Updates on Math Guides
              </ButtonLink>
            </div>
          </div>
          <div className="grid-paper flex flex-col gap-3 rounded-xl border border-border p-6">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-blue">Each guide will include</p>
            <ul className="grid grid-cols-2 gap-3">
              {["Relevant math topics", "Step-by-step explanations", "Visual references", "Worked examples"].map(
                (item) => (
                  <li key={item} className="rounded-md bg-paper p-4 font-heading font-bold text-navy shadow-sm ring-1 ring-border">
                    {item}
                  </li>
                ),
              )}
            </ul>
            <p className="text-sm text-ink/70">Grade levels and guide titles will be announced once finalized.</p>
          </div>
        </div>
      </section>

      <section
        id="math-behind-the-money"
        aria-labelledby="mbm-title"
        className="grid-paper-blue scroll-mt-24 border-y border-blue/20"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 md:px-6 md:py-20">
          <div className="flex flex-col gap-6">
            <StatusBadge tone="soon">Coming Soon</StatusBadge>
            <SectionHeading
              id="mbm-title"
              eyebrow="Video Series"
              title="The Math Behind the Money"
              intro={
                <>
                  <p>An educational video series exploring how math appears in everyday financial situations.</p>
                  <p>
                    Instead of teaching mathematical concepts in isolation, the series uses familiar situations to
                    demonstrate how numbers, fractions, decimals, percentages, and calculations are used in real life.
                  </p>
                </>
              }
            />
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mathTopics.map(({ title, icon: Icon, points }) => (
              <li key={title} className="flex flex-col gap-4 rounded-xl border border-border bg-paper p-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-navy text-gold">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <h3 className="text-lg font-bold leading-snug">{title}</h3>
                </div>
                <ul className="flex flex-col gap-1.5 text-sm">
                  {points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span aria-hidden="true" className="font-heading font-bold text-blue">
                        +
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4 rounded-xl bg-navy p-6 text-light-blue md:flex-row md:items-center md:justify-between md:p-8">
            <div className="flex flex-col gap-3">
              <p className="font-heading text-lg font-bold text-paper">More real-world examples in the series</p>
              <ul className="flex flex-wrap gap-2">
                {realWorldExamples.map((ex) => (
                  <li key={ex} className="rounded-full bg-paper/10 px-3 py-1 text-sm ring-1 ring-paper/20">
                    {ex}
                  </li>
                ))}
              </ul>
              <p className="text-sm">
                Video lessons have not been published yet. Sign up to hear when the first episodes are available.
              </p>
            </div>
            <ButtonLink href="/contact" variant="gold" arrow className="shrink-0">
              Explore Video Lessons {"\u2014"} Get Notified
            </ButtonLink>
          </div>
        </div>
      </section>

      <section id="downloadable-resources" aria-labelledby="downloads-title" className="scroll-mt-24 bg-paper">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            id="downloads-title"
            eyebrow="Downloadable Math Learning Resources"
            title="Learning Resources to Review, Practice, and Use Again."
            intro={
              <>
                <p>
                  Access educational materials designed to support students as they review mathematical concepts and
                  build confidence using what they have learned.
                </p>
                <p>
                  Planned resources may include math reference sheets, practice materials, educational activities, and
                  printable learning tools.
                </p>
              </>
            }
          />
          <div className="grid-paper-cream flex flex-col items-start gap-4 rounded-xl border-2 border-dashed border-gold p-8">
            <FileDown aria-hidden="true" className="size-10 text-blue" />
            <StatusBadge>In Development</StatusBadge>
            <p className="font-heading text-2xl font-bold text-navy">New learning resources are being developed.</p>
            <p className="text-sm">Downloads will appear here once files are published.</p>
            <ButtonLink href="/contact" arrow>
              Get Resource Updates
            </ButtonLink>
          </div>
        </div>
      </section>

      <section
        id="academic-support"
        aria-labelledby="support-title"
        className="grid-paper-cream scroll-mt-24 border-t border-gold/50"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 md:px-6 md:py-20">
          <SectionHeading
            id="support-title"
            eyebrow="Curated Academic Support"
            title="Additional Learning Support, All in One Place."
            intro={
              <p>
                Sometimes students need another explanation, a different learning format, or additional practice. Our
                curated academic support directory helps students and families discover external learning resources
                that may provide additional support.
              </p>
            }
          />
          <ThirdPartyNotice />
          {directoryGroups.map((group) => {
            const items = resources.filter((r) => r.directory?.includes(group))
            if (items.length === 0) return null
            return (
              <div key={group} className="flex flex-col gap-4">
                <h3 className="text-xl font-bold">{group}</h3>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((r) => (
                    <li key={r.title}>
                      <ResourceCard resource={r} />
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
          <div>
            <ButtonLink href="/resources" variant="outline" arrow>
              Browse the Full Resource Hub
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand
        title="Learning Doesn't Stop With One Lesson."
        copy="Explore educational videos, reference guides, and additional learning resources designed to help students keep building their skills."
      >
        <ButtonLink href="/financial-workforce-readiness" variant="gold" arrow>
          Explore Financial & Workforce Readiness
        </ButtonLink>
      </CtaBand>
    </>
  )
}
