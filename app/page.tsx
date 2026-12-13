import { HomeHero } from "@/components/home/hero"
import { Offerings } from "@/components/home/offerings"
import { ImpactSection, MathBehindMoney, PartnershipsTeaser, WhySection } from "@/components/home/sections"
import { CtaBand } from "@/components/page-blocks"
import { ButtonLink } from "@/components/ui/button-link"

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Offerings />
      <WhySection />
      <MathBehindMoney />
      <ImpactSection />
      <PartnershipsTeaser />
      <CtaBand
        title="The Next Generation Deserves More Than Information. They Deserve Preparation."
        copy="Explore our educational resources, learn about our developing programs, or connect with us about opportunities to work together."
      >
        <ButtonLink href="#offerings" variant="gold" arrow>
          Explore Our Offerings
        </ButtonLink>
        <ButtonLink href="/contact" variant="outline-light">
          Contact The Earning Curve
        </ButtonLink>
      </CtaBand>
    </>
  )
}
