import type { Metadata } from "next"
import { BookMarked, Briefcase, Church, GraduationCap, Library, Users } from "lucide-react"
import { ButtonLink } from "@/components/ui/button-link"
import { SectionHeading } from "@/components/ui/section-heading"
import { PageHero } from "@/components/page-blocks"
import { SiteForm } from "@/components/forms/site-form"

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "Partner with The Earning Curve to bring academic learning, financial education, and workforce readiness to the young people you serve.",
}

const audiences = [
  {
    title: "Schools & Educational Institutions",
    icon: GraduationCap,
    copy: "Academic learning resources and practical financial and workforce education that complement existing educational initiatives.",
  },
  {
    title: "Youth-Serving Organizations",
    icon: Users,
    copy: "Educational experiences that support the development of financial knowledge, life skills, and preparation for adulthood.",
  },
  {
    title: "Workforce Development Organizations",
    icon: Briefcase,
    copy: "Financial and workplace readiness education that complements youth employment and career development initiatives.",
  },
  {
    title: "Community Organizations & Churches",
    icon: Church,
    copy: "Opportunities to introduce practical educational topics through community programming and youth initiatives.",
  },
  {
    title: "Libraries & Educational Resource Providers",
    icon: Library,
    copy: "Potential collaborations around learning resources, educational content, and access to relevant information.",
  },
]

const opportunities = [
  {
    title: "Financial & Workforce Readiness Programming",
    copy: "Bring the action-based financial and workforce readiness approach to your participants as the program develops.",
  },
  {
    title: "Youth Educational Workshops and Learning Experiences",
    copy: "Focused sessions on topics such as the math behind money, savings, credit, and preparing for work.",
  },
  {
    title: "Educational Resource Collaboration",
    copy: "Work together on learning materials and educational content that serve your community.",
  },
  {
    title: "Community and Family Financial Education Events",
    copy: "Events that bring practical financial education to young people and the families who support them.",
  },
]

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="For Organizations"
        title="Bring Practical Education to the Young People You Serve."
        tone="blue"
      >
        <p className="text-pretty text-lg text-ink/90">
          The Earning Curve welcomes opportunities to collaborate with organizations interested in expanding access to
          academic learning, financial education, and workforce readiness.
        </p>
        <p className="text-pretty text-lg text-ink/90">
          We are interested in conversations with organizations seeking to complement existing youth initiatives with
          practical educational resources and experiences.
        </p>
        <div>
          <ButtonLink href="#inquiry" arrow>
            Start a Partnership Conversation
          </ButtonLink>
        </div>
      </PageHero>

      <section aria-labelledby="who-title" className="bg-paper">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 md:px-6 md:py-20">
          <SectionHeading
            id="who-title"
            eyebrow="Who We Work With"
            title="Organizations That Invest in Young People."
            intro={<p>These are the partner audiences we hope to work with. They are not a list of confirmed existing partners.</p>}
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map(({ title, icon: Icon, copy }) => (
              <li key={title} className="flex flex-col gap-3 rounded-xl border border-border bg-paper p-6">
                <Icon aria-hidden="true" className="size-7 text-blue" />
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-pretty text-sm">{copy}</p>
              </li>
            ))}
            <li className="grid-paper-cream flex flex-col justify-center gap-3 rounded-xl border border-gold p-6">
              <BookMarked aria-hidden="true" className="size-7 text-navy" />
              <p className="font-heading text-lg font-bold text-navy">{"Don't see your organization type?"}</p>
              <ButtonLink href="#inquiry" variant="text" arrow className="justify-start">
                Tell us about it
              </ButtonLink>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="opps-title" className="grid-paper-navy">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 md:px-6 md:py-20">
          <SectionHeading
            id="opps-title"
            light
            eyebrow="Partnership Opportunities"
            title="Four Ways to Work Together."
            intro={
              <p>
                Availability and scope are discussed individually with each organization. Not all opportunities are
                currently open for booking.
              </p>
            }
          />
          <ol className="grid gap-4 md:grid-cols-2">
            {opportunities.map((o) => (
              <li key={o.title} className="flex flex-col gap-3 rounded-xl bg-paper p-6">
                <h3 className="text-xl font-bold">{o.title}</h3>
                <p className="text-pretty">{o.copy}</p>
                <p className="mt-auto font-heading text-xs font-bold uppercase tracking-widest text-blue">
                  Scope discussed individually
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="inquiry" aria-labelledby="inquiry-title" className="grid-paper-cream scroll-mt-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[0.7fr_1.3fr]">
          <SectionHeading
            id="inquiry-title"
            eyebrow="Partnership Inquiry"
            title="Let's Discuss What Your Community Needs."
            intro={<p>Share a little about your organization and the young people you serve, and we will follow up to explore what might fit.</p>}
          />
          <div className="rounded-xl border border-border bg-paper p-5 md:p-8">
            <SiteForm formId="partnership" />
          </div>
        </div>
      </section>
    </>
  )
}
