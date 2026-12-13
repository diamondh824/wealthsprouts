import type { Metadata } from "next"
import Link from "next/link"
import { Mail, MapPin } from "lucide-react"
import { SiteForm } from "@/components/forms/site-form"
import { Eyebrow } from "@/components/ui/section-heading"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Questions about The Earning Curve's educational resources, future programs, or partnership opportunities? Get in touch.",
}

export default function ContactPage() {
  return (
    <section className="bg-light-blue">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="flex flex-col gap-6">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="text-5xl font-extrabold md:text-6xl">{"Let's Connect."}</h1>
          <p className="text-pretty text-lg text-ink/90">
            Have a question about our educational resources, future programs, or potential partnership opportunities?
            {" We'd love to hear from you."}
          </p>
          <ul className="flex flex-col gap-3 rounded-xl border border-border bg-paper p-5">
            <li className="flex items-start gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 text-blue" />
              <span>{site.contact.location}</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail aria-hidden="true" className="mt-0.5 size-5 text-blue" />
              {site.contact.email ? (
                <a href={`mailto:${site.contact.email}`} className="text-blue underline">
                  {site.contact.email}
                </a>
              ) : (
                <span>Use the form to reach us. Direct contact details will be shared soon.</span>
              )}
            </li>
          </ul>
          <p className="text-sm text-ink/80">
            Representing an organization?{" "}
            <Link href="/partnerships#inquiry" className="font-bold text-blue underline">
              Submit a partnership inquiry
            </Link>{" "}
            for a more detailed conversation.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-paper p-5 md:p-8">
          <SiteForm formId="contact" />
        </div>
      </div>
    </section>
  )
}
