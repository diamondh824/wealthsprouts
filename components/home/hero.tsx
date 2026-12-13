import Image from "next/image"
import { ButtonLink } from "@/components/ui/button-link"
import { Eyebrow } from "@/components/ui/section-heading"
import { CurveGraph } from "@/components/curve-graph"
import { site } from "@/lib/site"

export function HomeHero() {
  return (
    <section className="grid-paper border-b border-border">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="flex flex-col gap-6">
          <Eyebrow>{site.statement}</Eyebrow>
          <h1 className="text-balance text-4xl font-extrabold leading-[1.05] md:text-6xl">
            Preparing the Next Generation to <span className="text-blue">Learn, Earn</span>{" "}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10">{"& Lead."}</span>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-1 z-0 h-3 bg-gold md:h-4" />
            </span>
          </h1>
          <p className="max-w-xl text-pretty text-lg text-ink/90 md:text-xl">
            Academic learning, financial education, and practical resources that help young people prepare for real
            life.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="#offerings" arrow>
              Explore Our Offerings
            </ButtonLink>
            <ButtonLink href="/partnerships" variant="outline">
              Partner With Us
            </ButtonLink>
          </div>
        </div>

        <div className="relative rounded-xl border border-border bg-paper p-5 shadow-[8px_8px_0_0_var(--light-blue)] md:p-7">
          <Image
            src="/images/earning-curve-logo.png"
            alt="The Earning Curve Educational Services logo"
            width={1050}
            height={350}
            priority
            className="mx-auto h-auto w-full max-w-sm"
          />
          <div className="mt-4 rounded-lg border border-dashed border-navy/20 grid-paper p-2">
            <CurveGraph />
          </div>
          <p className="mt-3 text-center font-heading text-xs font-bold uppercase tracking-widest text-navy/70">
            Learning, plotted toward real life
          </p>
        </div>
      </div>
    </section>
  )
}
