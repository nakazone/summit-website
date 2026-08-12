'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Lock, Phone, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { menuServices } from '@/data/menuServices'
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/siteConfig'

type NavChild = { name: string; href: string; badge?: string }

const aboutDropdownItems: NavChild[] = [
  { name: 'About Us', href: '/about' },
  { name: 'Warranty', href: '/warranty' },
  { name: 'Service Areas', href: '/service-areas' },
]

const servicesDropdownItems: NavChild[] = menuServices.map(({ name, href }) => ({ name, href }))

const flooringDropdownItems: NavChild[] = [
  { name: 'Site-Finished Wood', href: '/flooring/site-finished-wood' },
  { name: 'Pre-Finished Wood', href: '/flooring/pre-finished-wood' },
  { name: 'Luxury Vinyl', href: '/flooring/luxury-vinyl' },
  { name: 'Laminate', href: '/flooring/laminate' },
]

type NavItem = {
  name: string
  href: string
  children?: NavChild[]
}

const navigation: NavItem[] = [
  { name: 'About', href: '/#about', children: aboutDropdownItems },
  { name: 'Services', href: '/services', children: servicesDropdownItems },
  { name: 'Flooring', href: '/flooring', children: flooringDropdownItems },
  { name: 'Contact', href: '/contact' },
]

const showAdminInHeader = process.env.NEXT_PUBLIC_SHOW_ADMIN_IN_HEADER === 'true'

const angularClip =
  'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpenSection, setMobileOpenSection] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const solid = scrolled || mobileMenuOpen

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300',
        solid
          ? 'bg-primary/95 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.65)] backdrop-blur-md'
          : 'bg-gradient-to-b from-black/55 via-black/25 to-transparent',
      )}
    >
      <div
        className={cn(
          'h-px transition-opacity duration-300',
          solid ? 'bg-gradient-to-r from-transparent via-secondary/70 to-transparent opacity-100' : 'opacity-0',
        )}
        aria-hidden
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[4.5rem] items-center justify-between md:h-20">
          <Link href="/" className="relative z-50 flex shrink-0 items-center" aria-label="Summit Flooring — Home">
            <Image
              src="/assets/logoSummitFlooring.png"
              alt=""
              width={90}
              height={90}
              className="h-12 w-auto object-contain md:h-14"
              priority
            />
          </Link>

          <nav ref={navRef} className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) =>
              item.children ? (
                <div key={item.name} className="relative">
                  <button
                    type="button"
                    aria-expanded={openMenu === item.name}
                    onClick={() => setOpenMenu(openMenu === item.name ? null : item.name)}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors',
                      openMenu === item.name ? 'text-secondary' : 'text-white/80 hover:text-white',
                    )}
                  >
                    {item.name}
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform duration-200',
                        openMenu === item.name && 'rotate-180',
                      )}
                    />
                  </button>

                  <div
                    className={cn(
                      'absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3 transition-[opacity,transform] duration-200',
                      openMenu === item.name
                        ? 'visible translate-y-0 opacity-100'
                        : 'invisible pointer-events-none -translate-y-1 opacity-0',
                    )}
                  >
                    <div
                      className="border border-secondary/30 bg-[#f7f3ec] py-2 shadow-[0_24px_48px_-20px_rgba(0,0,0,0.55)]"
                      style={{ clipPath: angularClip }}
                    >
                      <p className="px-4 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-secondary-800">
                        {item.name}
                      </p>
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          onClick={() => setOpenMenu(null)}
                          className="group flex items-center justify-between gap-3 border-l-2 border-transparent px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:border-secondary hover:bg-white/70"
                        >
                          <span>{child.name}</span>
                          {child.badge ? (
                            <span className="shrink-0 bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">
                              {child.badge}
                            </span>
                          ) : null}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-3 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/80 transition-colors hover:text-secondary"
                >
                  {item.name}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            {showAdminInHeader ? (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white/55 transition-colors hover:text-white"
                title="Admin Panel"
              >
                <Lock className="h-3.5 w-3.5" />
                Admin
              </Link>
            ) : null}
            <a
              href={SITE_PHONE_TEL}
              className="inline-flex items-center gap-2 text-sm font-medium text-white/85 transition-colors hover:text-secondary"
            >
              <Phone className="h-4 w-4 text-secondary" aria-hidden />
              {SITE_PHONE_DISPLAY}
            </a>
            <Link href="/free-estimate" className="cta-button cta-button-sm whitespace-nowrap">
              Free Estimate
            </Link>
          </div>

          <button
            type="button"
            className="relative z-50 flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:border-secondary hover:text-secondary lg:hidden"
            style={{ clipPath: angularClip }}
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <span className="flex flex-col gap-1.5" aria-hidden>
                <span className="h-px w-5 bg-current" />
                <span className="h-px w-3.5 bg-current" />
                <span className="h-px w-5 bg-current" />
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <div
        className={cn(
          'fixed inset-0 top-[4.5rem] z-40 bg-primary transition-[opacity,visibility] duration-300 md:top-20 lg:hidden',
          mobileMenuOpen ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0',
        )}
      >
        <div className="flex h-full flex-col overflow-y-auto px-4 pb-10 pt-4 sm:px-6">
          <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.22em] text-secondary">Menu</p>
          <nav className="space-y-1">
            {navigation.map((item) =>
              item.children ? (
                <div key={item.name} className="border-b border-white/10">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-4 text-left text-sm font-bold uppercase tracking-[0.16em] text-white"
                    onClick={() =>
                      setMobileOpenSection(mobileOpenSection === item.name ? null : item.name)
                    }
                    aria-expanded={mobileOpenSection === item.name}
                  >
                    {item.name}
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 text-secondary transition-transform',
                        mobileOpenSection === item.name && 'rotate-180',
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      'overflow-hidden transition-[max-height,opacity] duration-300',
                      mobileOpenSection === item.name ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0',
                    )}
                  >
                    <div className="space-y-1 pb-4 pl-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block border-l border-secondary/40 py-2.5 pl-4 text-sm text-white/75 transition-colors hover:text-secondary"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block border-b border-white/10 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ),
            )}
          </nav>

          <div className="mt-auto space-y-3 pt-10">
            <a
              href={SITE_PHONE_TEL}
              className="flex items-center justify-center gap-2 border border-white/20 px-4 py-3 text-sm font-medium text-white"
              style={{ clipPath: angularClip }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <Phone className="h-4 w-4 text-secondary" aria-hidden />
              {SITE_PHONE_DISPLAY}
            </a>
            <Link
              href="/free-estimate"
              className="cta-button block w-full text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Free Estimate
            </Link>
            {showAdminInHeader ? (
              <Link
                href="/admin"
                className="flex items-center justify-center gap-2 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white/50"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Lock className="h-3.5 w-3.5" />
                Admin
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  )
}
