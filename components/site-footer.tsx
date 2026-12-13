import Image from "next/image"
import Link from "next/link"
import { footerNav, site } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="grid-paper-navy text-light-blue">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 md:px-6 lg:flex-row lg:justify-between">
        <div className="flex max-w-sm flex-col gap-4">
          <div className="w-fit rounded-lg bg-paper p-3">
            <Image
              src="/images/earning-curve-logo.png"
              alt="The Earning Curve Educational Services"
              width={1050}
              height={350}
              className="h-14 w-auto"
            />
          </div>
          <p className="font-heading text-lg font-bold text-paper">{site.legalName}</p>
          <p className="text-gold">{site.tagline}</p>
          <p className="text-sm">{site.contact.location}</p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <nav aria-label="Footer">
            <h2 className="mb-4 font-heading text-sm font-bold uppercase tracking-widest text-paper!">Explore</h2>
            <ul className="flex flex-col gap-2 text-sm">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-gold hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 font-heading text-sm font-bold uppercase tracking-widest text-paper!">Connect</h2>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <Link href="/contact" className="hover:text-gold hover:underline">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/partnerships#inquiry" className="hover:text-gold hover:underline">
                  Partnership Inquiry
                </Link>
              </li>
              <li>
                <Link href="/financial-workforce-readiness#interest-form" className="hover:text-gold hover:underline">
                  Program Interest List
                </Link>
              </li>
              {site.social.length > 0 ? (
                site.social.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-gold hover:underline">
                      {s.label}
                    </a>
                  </li>
                ))
              ) : (
                <li className="text-light-blue/70">Social media links coming soon</li>
              )}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-heading text-sm font-bold uppercase tracking-widest text-paper!">Legal</h2>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <Link href="/privacy" className="hover:text-gold hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-gold hover:underline">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-paper/15">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-light-blue/80 md:px-6">
          {"\u00A9"} 2026 {site.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
