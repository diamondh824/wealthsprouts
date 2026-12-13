import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/page-blocks"

export const metadata: Metadata = { title: "Privacy Policy" }

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" subtitle="How The Earning Curve handles information you share." />
      <section className="bg-paper">
        <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-14 md:px-6">
          <h2 className="text-2xl font-bold">Information you provide</h2>
          <p>
            Our interest lists, partnership inquiry form, and contact form ask for details such as your name, email
            address, organization, and the topics you are interested in. We use this information only to respond to
            you and to share updates you asked for.
          </p>
          <h2 className="text-2xl font-bold">Email updates</h2>
          <p>
            Program and resource updates are sent only when you check the consent box on an interest form. You can
            unsubscribe at any time.
          </p>
          <h2 className="text-2xl font-bold">Third-party websites</h2>
          <p>
            Our resource directories link to independently operated websites. Their privacy practices are governed by
            their own policies.
          </p>
          <h2 className="text-2xl font-bold">Questions</h2>
          <p>
            Reach us through the{" "}
            <Link href="/contact" className="font-bold text-blue underline">
              contact form
            </Link>{" "}
            with any questions about this policy.
          </p>
          <p className="text-sm text-ink/70">This policy will be updated as our programs and services develop.</p>
        </div>
      </section>
    </>
  )
}
