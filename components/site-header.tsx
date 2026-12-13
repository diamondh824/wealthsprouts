"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { mainNav } from "@/lib/site"

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [lastPath, setLastPath] = useState(pathname)

  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 md:px-6">
        <Link href="/" className="shrink-0" aria-label="The Earning Curve home">
          <Image
            src="/images/earning-curve-logo.png"
            alt="The Earning Curve Educational Services"
            width={1050}
            height={350}
            priority
            className="h-12 w-auto md:h-14"
          />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-md px-2.5 py-2 text-sm font-bold transition-colors ${
                      active ? "bg-light-blue text-navy" : "text-navy/80 hover:bg-light-blue/60 hover:text-navy"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#offerings"
            className="hidden rounded-md bg-gold px-4 py-2.5 font-heading text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-paper sm:inline-flex"
          >
            Explore Our Programs
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex size-11 items-center justify-center rounded-md border border-border text-navy xl:hidden"
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Main mobile"
        className={`border-t border-border bg-paper xl:hidden ${open ? "block" : "hidden"}`}
      >
        <ul className="mx-auto flex max-w-7xl flex-col px-4 py-3 md:px-6">
          {mainNav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-md px-3 py-3 font-bold ${active ? "bg-light-blue text-navy" : "text-navy"}`}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
          <li className="pt-2 sm:hidden">
            <Link
              href="/#offerings"
              className="block rounded-md bg-gold px-3 py-3 text-center font-heading font-bold text-navy"
            >
              Explore Our Programs
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
