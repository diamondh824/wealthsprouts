import type { Metadata } from "next"
import { Banknote, Building2, Gauge, Home, LineChart, PiggyBank } from "lucide-react"
import { ButtonLink } from "@/components/ui/button-link"
import { StatusBadge } from "@/components/ui/status-badge"
import { SectionHeading } from "@/components/ui/section-heading"
import { CheckList, CtaBand, PageHero } from "@/components/page-blocks"
import { ImpactGoalsGrid } from "@/components/impact-goals"
import { SiteForm } from "@/components/forms/site-form"

export const metadata: Metadata = {
  title: "Financial & Workforce Readiness",
  description:
    "An action-based financial and workforce readiness program in development for young people ages 14\u201324. Join the program interest list.",
}

const stages = [
  {
    name: "LEARN",
    copy: "Understand financial concepts, employment responsibilities, and the decisions young people will encounter.",
  },
  { name: "PLAN", copy: "Identify individual goals, evaluate options, and develop practical action steps." },
  {
    name: "ACT",
    copy: "Take appropriate steps toward opening accounts, saving money, understanding credit, preparing for employment, and building financial foundations.",
  },
]

const readinessAreas = [
  {
    title: "Banking & Financial Accounts",
    icon: Building2,
    learn:
      "Learn how financial institutions work, understand checking and savings accounts, compare account features, and prepare to establish appropriate financial accounts.",
    apply: "Help eligible participants understand the process of opening and establishing accounts.",
  },
  {
    title: "Savings & Financial Goals",
    icon: PiggyBank,
    learn:
      "Learn how to establish savings goals, determine how much to save, develop a savings routine, and monitor progress.",
    apply: "Participants work toward actual savings goals and track their accumulated savings.",
  },
  {
    title: "Credit Education & Road to 700",
    icon: Gauge,
    learn: "Understand credit reports, credit scores, payment history, utilization, and responsible credit use.",
    apply:
      "Eligible participants may review their credit profiles, identify areas for improvement, and develop credit-building action plans.",
  },
  {
    title: "Investing & Wealth-Building",
    icon: LineChart,
    learn: "Introduce investment concepts, account types, risk, diversification, and the role of long-term investing.",
    apply:
      "Help eligible participants understand how to begin participating in investing and take appropriate initial steps.",
    note: "Educational only. The program does not promise investment returns or provide personalized investment recommendations.",
  },
  {
    title: "Income, Paychecks & Taxes",
    icon: Banknote,
    learn:
      "Understand gross pay, take-home pay, payroll deductions, W-2 forms, tax withholding, and employment income.",
    apply: "Help participants understand their own employment income and make informed decisions about managing it.",
  },
  {
    title: "Financial Independence",
    icon: Home,
    learn:
      "Explore the financial decisions involved in independent living, including housing, transportation, insurance, utilities, and managing expenses.",
    apply: "Help participants develop financial plans and prepare for upcoming responsibilities.",
  },
]

const workforceAreas = [
  "Career exploration.",
  "Job applications and resumes.",
  "Interview preparation.",
  "Workplace communication.",
  "Professionalism and workplace expectations.",
  "Understanding employee benefits.",
  "Paychecks and payroll.",
  "Taxes and employment documentation.",
  "Workplace rights and responsibilities.",
  "Problem-solving and accountability.",
]

const toolkitItems = [
  "Employment preparation.",
  "Paychecks and income.",
  "Taxes and employment forms.",
  "Banking.",
  "Employee benefits.",
  "Workplace rights.",
  "Budgeting.",
  "Professional communication.",
]

const audience = [
  "High school students.",
  "College and postsecondary students.",
  "Young adults entering the workforce.",
  "Young people transitioning toward independent living.",
  "Participants served through youth-development and workforce organizations.",
]

export default function FinancialPage() {
  return (
    <>
      <PageHero
        eyebrow="Go Beyond Basic Financial Education. Move From Knowledge to Action."
        title="Financial Knowledge Is the Beginning. Real-World Progress Is the Goal."
        aside={
          <div className="grid-paper-navy flex flex-col gap-4 rounded-xl p-6 text-light-blue md:p-8">
            <StatusBadge>Program in Development {"\u2014"} Future Launch</StatusBadge>
            <p className="font-heading text-2xl font-bold text-paper">Built for ages 14{"\u2013"}24</p>
            <p>
              Six financial readiness areas, a workforce readiness curriculum, and a practical toolkit {"\u2014"} all
              designed around taking real next steps.
            </p>
            <p className="text-sm text-light-blue/80">Not yet open for enrollment. Join the interest list for updates.</p>
          </div>
        }
      >
        <p className="text-pretty text-lg text-ink/90">
          Young people need more than lessons about saving, banking, credit, and employment. They need opportunities to
          put that knowledge to work.
        </p>
        <p className="text-pretty text-lg text-ink/90">
          The Earning Curve is developing an action-based financial and workforce readiness program that helps young
          people work toward meaningful financial goals, develop practical money habits, and prepare for the
          responsibilities and opportunities that come with adulthood.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#interest-form" arrow>
            Join the Program Interest List
          </ButtonLink>
          <ButtonLink href="#goals" variant="outline">
            Explore Our 2030 Impact Goals
          </ButtonLink>
        </div>
      </PageHero>

      <section aria-labelledby="different-title" className="bg-paper">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 md:px-6 md:py-20">
          <SectionHeading
            id="different-title"
            eyebrow="What Makes This Different?"
            title="From Learning About It to Taking the Next Step."
          />
          <ol className="grid gap-4 md:grid-cols-3">
            {stages.map((s, i) => (
              <li
                key={s.name}
                className={`relative flex flex-col gap-3 rounded-xl p-6 ${
                  i === 2 ? "bg-navy text-light-blue" : i === 1 ? "bg-blue text-paper" : "grid-paper-blue border border-blue/20"
                }`}
              >
                <span className={`font-heading text-sm font-bold ${i === 0 ? "text-blue" : "text-gold"}`}>
                  Stage {i + 1}
                </span>
                <h3 className={`text-3xl font-extrabold tracking-wide ${i === 0 ? "" : "text-paper!"}`}>{s.name}</h3>
                <p className="text-pretty">{s.copy}</p>
              </li>
            ))}
          </ol>
          <p className="max-w-3xl text-pretty text-lg text-ink/90">
            The program is designed to connect education with practical implementation. Participants will not simply
            complete lessons about financial concepts; they will have opportunities to work toward individual goals and
            track meaningful progress.
          </p>
        </div>
      </section>

      <section aria-labelledby="financial-title" className="grid-paper-blue border-y border-blue/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 md:px-6 md:py-20">
          <SectionHeading id="financial-title" eyebrow="Financial Readiness" title="Six Areas, Each With a Practical Next Step." />
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {readinessAreas.map(({ title, icon: Icon, learn, apply, note }) => (
              <li key={title} className="flex flex-col gap-4 rounded-xl border border-border bg-paper p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-light-blue text-blue">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="text-lg font-bold leading-snug">{title}</h3>
                </div>
                <p className="text-pretty text-sm">{learn}</p>
                <div className="mt-auto rounded-md border-t-2 border-gold bg-cream p-4">
                  <p className="font-heading text-xs font-bold uppercase tracking-widest text-navy">
                    Practical application
                  </p>
                  <p className="mt-1 text-sm">{apply}</p>
                </div>
                {note && <p className="text-xs text-ink/70">{note}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="workforce-title" className="bg-paper">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-2">
          <SectionHeading
            id="workforce-title"
            eyebrow="Workforce Readiness"
            title="Prepare for the Workplace, Not Just the Job Interview."
            intro={<p>Learning and preparation areas that carry young people from the first application through their first paychecks and beyond.</p>}
          />
          <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
            {workforceAreas.map((a) => (
              <li key={a} className="bg-paper p-4 font-heading font-semibold text-navy">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="toolkit-title" className="grid-paper-cream border-y border-gold/50">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="flex flex-col gap-6">
            <SectionHeading
              id="toolkit-title"
              eyebrow="Youth Workforce Readiness Toolkit"
              title="A Practical Toolkit for the Transition Into Work."
              intro={
                <p>
                  The workforce readiness toolkit is designed to help young people understand important employment and
                  financial responsibilities as they prepare to enter the workforce.
                </p>
              }
            />
            <div className="flex flex-col gap-3">
              <p className="font-bold text-navy">The toolkit will address:</p>
              <div className="grid gap-x-6 sm:grid-cols-2">
                <CheckList items={toolkitItems.slice(0, 4)} />
                <CheckList items={toolkitItems.slice(4)} />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 rounded-xl bg-navy p-8 text-light-blue">
            <p className="font-heading text-7xl font-extrabold text-gold">250</p>
            <p className="font-heading text-xl font-bold text-paper">Youth Workforce Readiness Toolkits</p>
            <p className="text-sm">
              Our 2030 goal: at least 250 young people completing workforce readiness toolkits, measured by the number
              of unique young people who complete the required toolkit activities.
            </p>
          </div>
        </div>
      </section>

      <section id="goals" aria-labelledby="goals-title" className="scroll-mt-24 bg-paper">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 md:px-6 md:py-20">
          <SectionHeading
            id="goals-title"
            eyebrow="Our 2030 Goals"
            title="More Than Information. Measurable Progress."
            intro={
              <p>
                Our long-term vision is to help young people move from learning financial concepts to taking meaningful
                steps toward stronger financial foundations and workforce preparation.
              </p>
            }
          />
          <ImpactGoalsGrid />
        </div>
      </section>

      <section aria-labelledby="who-title" className="grid-paper-blue border-y border-blue/20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-2">
          <SectionHeading
            id="who-title"
            eyebrow="Who Is This For?"
            title="Young People Preparing for Independence and Employment."
            intro={
              <p>
                The program is designed for young people preparing for financial independence and employment,
                primarily ages 14{"\u2013"}24.
              </p>
            }
          />
          <div className="flex flex-col gap-4 rounded-xl border border-border bg-paper p-6">
            <p className="font-bold text-navy">Potential participants may include:</p>
            <CheckList items={audience} />
          </div>
        </div>
      </section>

      <section aria-labelledby="org-title" className="bg-paper">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 md:px-6 md:py-16 lg:flex-row lg:items-center lg:justify-between">
          <SectionHeading
            id="org-title"
            eyebrow="Organizational Partnerships"
            title="Bring This Programming to the Young People You Serve."
            intro={
              <>
                <p>
                  The Earning Curve welcomes partnerships with organizations interested in helping young people build
                  financial foundations and prepare for the workforce.
                </p>
                <p>
                  Potential partners include schools, youth-serving organizations, community organizations, churches,
                  libraries, and workforce development initiatives. Organizations interested in bringing educational
                  programming to their participants may contact us to discuss opportunities.
                </p>
              </>
            }
          />
          <ButtonLink href="/partnerships#inquiry" variant="gold" arrow className="shrink-0">
            Discuss a Partnership
          </ButtonLink>
        </div>
      </section>

      <section id="interest-form" aria-labelledby="form-title" className="grid-paper-cream scroll-mt-24 border-t border-gold/50">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-5">
            <StatusBadge>Join the Interest List</StatusBadge>
            <SectionHeading
              id="form-title"
              title="Stay Connected as the Program Develops."
              intro={
                <p>
                  The Financial & Workforce Readiness Program is being developed for a future launch. Join the interest
                  list to receive updates about program development, participation opportunities, and availability.
                </p>
              }
            />
          </div>
          <div className="rounded-xl border border-border bg-paper p-5 md:p-8">
            <SiteForm formId="program" />
          </div>
        </div>
      </section>

      <CtaBand
        title="Preparation Starts Before the First Paycheck."
        copy="Explore the other ways The Earning Curve connects learning to real life."
      >
        <ButtonLink href="/math-academic-learning" variant="gold" arrow>
          Explore Math & Academic Learning
        </ButtonLink>
        <ButtonLink href="/younger-learner-resources" variant="outline-light">
          Younger Learner Resources
        </ButtonLink>
      </CtaBand>
    </>
  )
}
