import type { Metadata } from "next"
import { PageHero } from "@/components/page-blocks"
import { ResourceHub } from "@/components/resource-hub"
import { ThirdPartyNotice } from "@/components/resource-card"

export const metadata: Metadata = {
  title: "Resource Hub",
  description:
    "Educational resources from The Earning Curve alongside selected external learning, financial education, and workforce readiness resources.",
}

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resource Hub"
        title="Learning Resources, Gathered in One Place."
        subtitle="Resources from The Earning Curve and selected external learning resources for students, families, and educators."
      >
        <ThirdPartyNotice />
      </PageHero>
      <section aria-label="Resources" className="grid-paper-blue">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
          <ResourceHub />
        </div>
      </section>
    </>
  )
}
