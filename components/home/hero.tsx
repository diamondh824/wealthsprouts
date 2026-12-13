import Image from "next/image"
import { ButtonLink } from "@/components/ui/button-link"
import { Eyebrow } from "@/components/ui/section-heading"
import { site } from "@/lib/site"

export function HomeHero() {
  return (
    <section className="overflow-hidden bg-light-blue">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16 lg:py-24">
        <div className="flex flex-col gap-6">
          <Eyebrow>{site.statement}</Eyebrow>
          <h1 className="text-balance text-4xl font-extrabold leading-[1.05] md:text-6xl">
            Preparing the Next Generation to <span className="text-blue">Learn, Earn</span>{" "}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10">{"& Lead."}</span>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-1 z-0 h-3 bg-gold md:h-4" />
            </span>
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-ink md:text-xl">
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

        <div className="relative pb-10 pl-4 md:pl-8">
          <div aria-hidden="true" className="absolute right-0 top-8 bottom-0 left-12 rounded-3xl bg-sky/40" />
          <div className="relative overflow-hidden rounded-3xl shadow-xl shadow-navy/10">
            <Image
              src="/images/hero-mentor.png"
              alt="A mentor and a teenage student reviewing a budget worksheet together on a laptop"
              width={1200}
              height={900}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/3] h-auto w-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-0 flex items-center gap-3 rounded-2xl bg-paper px-4 py-3 shadow-lg shadow-navy/10 md:px-5 md:py-4">
            <Image src="/images/ec-symbol.png" alt="" width={330} height={180} className="h-8 w-auto md:h-10" />
            <p className="font-heading text-sm font-bold leading-tight text-navy md:text-base">
              Learning that connects
              <br />
              <span className="text-blue">to real life.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
