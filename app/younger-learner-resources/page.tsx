import type { Metadata } from "next"
import { Coins, Compass, Flag, HandCoins, Lightbulb, Scale, ShoppingBasket } from "lucide-react"
import { ButtonLink } from "@/components/ui/button-link"
import { StatusBadge } from "@/components/ui/status-badge"
import { SectionHeading } from "@/components/ui/section-heading"
import { ArtPlaceholder, CtaBand, PageHero } from "@/components/page-blocks"
import { SiteForm } from "@/components/forms/site-form"

export const metadata: Metadata = {
  title: "Younger Learner Resources",
  description:
    "Bayou Book, Money Maggie, and age-appropriate activities introducing money concepts to younger learners ages 10\u201314.",
}

const topics = [
  { label: "Understanding money.", icon: Coins },
  { label: "Earning and saving.", icon: HandCoins },
  { label: "Needs and wants.", icon: Scale },
  { label: "Spending decisions.", icon: ShoppingBasket },
  { label: "Setting goals.", icon: Flag },
  { label: "Making thoughtful choices.", icon: Compass },
  { label: "Everyday financial concepts.", icon: Lightbulb },
]

export default function YoungerLearnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Offering 03 \u00B7 Primarily ages 10\u201314"
        title="Big Ideas Can Start With Little Steps."
        tone="cream"
      >
        <StatusBadge>Resources in Development</StatusBadge>
        <p className="text-pretty text-lg text-ink/90">
          Important concepts about money, decision-making, and everyday life can be introduced long before adulthood.
        </p>
        <p className="text-pretty text-lg text-ink/90">
          The Earning Curve is developing engaging educational resources for younger learners through stories,
          characters, activities, and age-appropriate learning experiences.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#bayou-book" arrow>
            Meet Bayou Book
          </ButtonLink>
          <ButtonLink href="#money-maggie" variant="outline">
            Meet Money Maggie
          </ButtonLink>
        </div>
      </PageHero>

      <section id="bayou-book" aria-labelledby="bayou-title" className="scroll-mt-24 bg-paper">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <ArtPlaceholder
            label="Bayou Book cover art"
            note="Official cover artwork will appear here once it is finalized."
            className="aspect-[3/4] w-full max-w-sm justify-self-center"
          />
          <div className="flex flex-col gap-6">
            <StatusBadge>In Development</StatusBadge>
            <SectionHeading
              id="bayou-title"
              eyebrow="Featured Project"
              title="Meet Bayou Book"
              intro={
                <>
                  <p>
                    Bayou Book is an educational book project designed to introduce younger readers to money concepts
                    and real-life decisions through approachable storytelling and learning activities.
                  </p>
                  <p>
                    The project is being developed as a chapter-based educational experience with opportunities for
                    readers to explore concepts, reflect on choices, and engage with activities.
                  </p>
                </>
              }
            />
            <ul className="flex flex-wrap gap-2">
              {["Chapter-based stories", "Reflection on choices", "Learning activities"].map((t) => (
                <li key={t} className="rounded-full bg-light-blue px-3 py-1 text-sm font-bold text-navy">
                  {t}
                </li>
              ))}
            </ul>
            <div>
              <ButtonLink href="#updates" arrow>
                Get Bayou Book Updates
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section id="money-maggie" aria-labelledby="maggie-title" className="grid-paper-blue scroll-mt-24 border-y border-blue/20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="flex flex-col gap-6">
            <StatusBadge>In Development</StatusBadge>
            <SectionHeading
              id="maggie-title"
              eyebrow="Featured Project"
              title="Meet Money Maggie"
              intro={
                <>
                  <p>
                    Money Maggie is a character-led educational experience designed to make money concepts more
                    relatable and engaging for younger learners.
                  </p>
                  <p>
                    Through character-driven content and age-appropriate activities, Money Maggie will help introduce
                    foundational financial concepts and encourage young learners to think about everyday money
                    decisions.
                  </p>
                </>
              }
            />
            <div>
              <ButtonLink href="#updates" arrow>
                Get Money Maggie Updates
              </ButtonLink>
            </div>
          </div>
          <ArtPlaceholder
            label="Money Maggie character art"
            note="Official character artwork will appear here once it is finalized."
            tone="cream"
            className="aspect-square w-full max-w-sm justify-self-center"
          />
        </div>
      </section>

      <section aria-labelledby="explore-title" className="bg-paper">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 md:px-6 md:py-20">
          <SectionHeading
            id="explore-title"
            eyebrow="What Younger Learners Can Explore"
            title="Foundational Ideas, Introduced Early."
            intro={<p>These are the intended learning topics for our younger learner resources as they are developed.</p>}
          />
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {topics.map(({ label, icon: Icon }, i) => (
              <li
                key={label}
                className={`flex flex-col gap-4 rounded-xl p-5 ${
                  i % 3 === 0 ? "bg-gold text-navy" : i % 3 === 1 ? "bg-light-blue text-navy" : "bg-cream text-navy ring-1 ring-gold"
                }`}
              >
                <Icon aria-hidden="true" className="size-7" />
                <span className="font-heading text-lg font-bold leading-snug">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="updates" aria-labelledby="updates-title" className="grid-paper-cream scroll-mt-24 border-t border-gold/50">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-5">
            <StatusBadge>Join the Interest List</StatusBadge>
            <SectionHeading
              id="updates-title"
              title="Be Part of What's Growing."
              intro={
                <p>
                  {"We're"} developing new educational resources for younger learners. Join the interest list to
                  receive updates about Bayou Book, Money Maggie, and future learning materials.
                </p>
              }
            />
          </div>
          <div className="rounded-xl border border-border bg-paper p-5 md:p-8">
            <SiteForm formId="younger" />
          </div>
        </div>
      </section>

      <CtaBand
        title="Growing Learners Into Prepared Young Adults."
        copy="See how our work continues with academic learning and financial and workforce readiness."
      >
        <ButtonLink href="/math-academic-learning" variant="gold" arrow>
          Explore Math & Academic Learning
        </ButtonLink>
        <ButtonLink href="/about" variant="outline-light">
          About The Earning Curve
        </ButtonLink>
      </CtaBand>
    </>
  )
}
