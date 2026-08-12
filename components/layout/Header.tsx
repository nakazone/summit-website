'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useRef, useEffect, type ReactNode } from 'react'
import { Lock, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { menuServices } from '@/data/menuServices'
import { SITE_PHONE_TEL } from '@/lib/siteConfig'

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
  badge?: string
}

const leftNavigation: NavItem[] = [
  { name: 'About', href: '/#about', children: aboutDropdownItems },
  { name: 'Services', href: '/services', children: servicesDropdownItems },
]

const rightNavigation: NavItem[] = [
  { name: 'Flooring', href: '/flooring', children: flooringDropdownItems },
  { name: 'Contact', href: '/contact' },
]

const navigation: NavItem[] = [...leftNavigation, ...rightNavigation]

const showAdminInHeader = process.env.NEXT_PUBLIC_SHOW_ADMIN_IN_HEADER === 'true'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false)
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false)
  const [flooringDropdownOpen, setFlooringDropdownOpen] = useState(false)
  const aboutDropdownRef = useRef<HTMLDivElement>(null)
  const servicesDropdownRef = useRef<HTMLDivElement>(null)
  const flooringDropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node
      if (aboutDropdownRef.current && !aboutDropdownRef.current.contains(target)) {
        setAboutDropdownOpen(false)
      }
      if (servicesDropdownRef.current && !servicesDropdownRef.current.contains(target)) {
        setServicesDropdownOpen(false)
      }
      if (flooringDropdownRef.current && !flooringDropdownRef.current.contains(target)) {
        setFlooringDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const closeAllDropdowns = () => {
    setAboutDropdownOpen(false)
    setServicesDropdownOpen(false)
    setFlooringDropdownOpen(false)
  }

  const isOpen = (name: string) =>
    (name === 'About' && aboutDropdownOpen) ||
    (name === 'Services' && servicesDropdownOpen) ||
    (name === 'Flooring' && flooringDropdownOpen)

  const toggleDropdown = (name: string) => {
    if (name === 'About') {
      setAboutDropdownOpen(!aboutDropdownOpen)
      setServicesDropdownOpen(false)
      setFlooringDropdownOpen(false)
    } else if (name === 'Services') {
      setServicesDropdownOpen(!servicesDropdownOpen)
      setAboutDropdownOpen(false)
      setFlooringDropdownOpen(false)
    } else if (name === 'Flooring') {
      setFlooringDropdownOpen(!flooringDropdownOpen)
      setAboutDropdownOpen(false)
      setServicesDropdownOpen(false)
    }
  }

  const dropdownRefFor = (name: string) => {
    if (name === 'About') return aboutDropdownRef
    if (name === 'Services') return servicesDropdownRef
    if (name === 'Flooring') return flooringDropdownRef
    return undefined
  }

  const renderDesktopItem = (item: NavItem, align: 'left' | 'right' = 'left'): ReactNode => {
    if (item.children) {
      return (
        <div key={item.name} className="relative" ref={dropdownRefFor(item.name)}>
          <button
            type="button"
            onClick={() => toggleDropdown(item.name)}
            className={cn(
              'relative flex items-center gap-1 py-2 text-sm font-medium transition-all duration-200',
              "after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:rounded-full after:bg-secondary after:transition-all after:duration-200",
              isOpen(item.name)
                ? 'text-white after:w-full'
                : 'text-white/90 after:w-0 hover:text-white hover:after:w-full',
            )}
          >
            {item.name}
            <ChevronDown
              className={cn('h-4 w-4 transition-transform', isOpen(item.name) && 'rotate-180')}
            />
          </button>
          <div
            className={cn(
              'absolute top-full min-w-[200px] origin-top pt-2 transition-[opacity,transform] duration-500 ease-out',
              align === 'right' ? 'right-0' : 'left-0',
              isOpen(item.name)
                ? 'visible translate-y-0 scale-100 opacity-100'
                : 'invisible pointer-events-none -translate-y-2 scale-[0.97] opacity-0',
            )}
          >
            <div className="overflow-hidden rounded-lg border border-gray-100 border-t-2 border-t-secondary bg-white py-2 shadow-xl shadow-primary/20">
              {item.children.map((child) => (
                <Link
                  key={child.name}
                  href={child.href}
                  className="flex items-center justify-between gap-3 border-l-2 border-l-transparent px-4 py-2.5 text-sm font-medium text-text-dark transition-all duration-150 hover:border-l-secondary hover:bg-primary/5 hover:text-primary"
                  onClick={closeAllDropdowns}
                >
                  <span>{child.name}</span>
                  {child.badge ? (
                    <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-text-dark">
                      {child.badge}
                    </span>
                  ) : null}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )
    }

    return (
      <Link
        key={item.name}
        href={item.href}
        className="relative inline-flex items-center gap-2 py-2 text-sm font-medium text-white/90 transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-secondary after:transition-all hover:text-white hover:after:w-full"
      >
        <span>{item.name}</span>
        {item.badge ? (
          <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-text-dark">
            {item.badge}
          </span>
        ) : null}
      </Link>
    )
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-50 bg-primary shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Desktop: left links | centered logo | right links + CTAs */}
        <div className="relative hidden h-20 items-center md:h-24 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
          <nav className="flex items-center justify-end gap-8">
            {leftNavigation.map((item) => renderDesktopItem(item, 'left'))}
          </nav>

          <Link href="/" className="flex items-center justify-center" aria-label="Summit Flooring — Home">
            <Image
              src="/assets/logoSummitFlooring.png"
              alt=""
              width={90}
              height={90}
              className="h-14 w-auto object-contain md:h-20"
              priority
            />
          </Link>

          <div className="flex items-center justify-between gap-6">
            <nav className="flex items-center gap-8">
              {rightNavigation.map((item) => renderDesktopItem(item, 'right'))}
            </nav>
            <div className="flex shrink-0 items-center gap-3">
              {showAdminInHeader && (
                <Link
                  href="/admin"
                  className="flex items-center gap-2 rounded-md border border-white/30 px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                  title="Admin Panel"
                >
                  <Lock className="h-4 w-4" />
                  Admin
                </Link>
              )}
              <Link href="/free-estimate" className="cta-button cta-button-sm whitespace-nowrap">
                Get Free Estimate
              </Link>
              <a href={SITE_PHONE_TEL} className="cta-button-outline-dark cta-button-sm whitespace-nowrap">
                Call Now
              </a>
            </div>
          </div>
        </div>

        {/* Mobile / tablet bar */}
        <div className="relative flex h-20 items-center justify-center md:h-24 lg:hidden">
          <Link href="/" className="flex items-center" aria-label="Summit Flooring — Home">
            <Image
              src="/assets/logoSummitFlooring.png"
              alt=""
              width={90}
              height={90}
              className="h-14 w-auto object-contain md:h-20"
              priority
            />
          </Link>
          <button
            type="button"
            className="absolute right-0 z-50 flex cursor-pointer flex-col gap-1.5 border-none bg-transparent p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            <span
              className={cn(
                'h-0.5 w-6 rounded bg-white transition-all',
                mobileMenuOpen && 'translate-y-2 rotate-45',
              )}
            />
            <span
              className={cn('h-0.5 w-6 rounded bg-white transition-all', mobileMenuOpen && 'opacity-0')}
            />
            <span
              className={cn(
                'h-0.5 w-6 rounded bg-white transition-all',
                mobileMenuOpen && '-translate-y-2 -rotate-45',
              )}
            />
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={cn(
            'overflow-hidden transition-all duration-400 lg:hidden',
            mobileMenuOpen ? 'max-h-[85vh] overflow-y-auto opacity-100' : 'max-h-0 opacity-0',
          )}
        >
          <nav className="space-y-1 py-4">
            {navigation.map((item) =>
              item.children ? (
                <div key={item.name} className="border-b border-white/10">
                  <div className="px-4 py-3 text-base font-medium text-white">{item.name}</div>
                  <div className="space-y-1 pb-2 pl-4">
                    {item.children.map((child) => (
                      <Link
                        key={child.name}
                        href={child.href}
                        className="flex items-center justify-between gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <span>{child.name}</span>
                        {child.badge ? (
                          <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-text-dark">
                            {child.badge}
                          </span>
                        ) : null}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-base font-medium text-white transition-colors hover:bg-white/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{item.name}</span>
                  {item.badge ? (
                    <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-text-dark">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              ),
            )}
            <div className="space-y-2 px-4 pt-4">
              {showAdminInHeader && (
                <Link
                  href="/admin"
                  className="flex w-full items-center justify-center gap-2 rounded-md border border-white/30 px-4 py-3 text-center text-sm font-medium text-white/90 transition-all hover:bg-white/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Lock className="h-4 w-4" />
                  Admin
                </Link>
              )}
              <Link
                href="/free-estimate"
                className="cta-button cta-button-sm block w-full text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Free Estimate
              </Link>
              <a
                href={SITE_PHONE_TEL}
                className="cta-button-outline-dark cta-button-sm block w-full text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Call Now
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
