import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/page-blocks"

export const metadata: Metadata = { title: "Terms of Use" }

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Use" subtitle="Guidelines for using The Earning Curve website." />
      <section className="bg-paper">
        <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-14 md:px-6">
          <h2 className="text-2xl font-bold">Educational purpose</h2>
          <p>
            Content on this website is provided for general educational purposes. It is not personalized financial,
            investment, tax, or legal advice.
          </p>
          <h2 className="text-2xl font-bold">Programs in development</h2>
          <p>
            Programs and resources labeled In Development, Coming Soon, or Future Program are not yet available.
            Joining an interest list does not guarantee enrollment or participation.
          </p>
          <h2 className="text-2xl font-bold">Impact goals</h2>
          <p>Our 2030 impact goals are organizational goals, not guaranteed individual outcomes.</p>
          <h2 className="text-2xl font-bold">Third-party resources</h2>
          <p>
            External resources are independently operated. The Earning Curve does not guarantee their services,
            pricing, or availability.
          </p>
          <h2 className="text-2xl font-bold">Brand assets</h2>
          <p>The Earning Curve name and logo belong to The Earning Curve Educational Services.</p>
          <p>
            Questions?{" "}
            <Link href="/contact" className="font-bold text-blue underline">
              Contact us
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  )
}
