import Link from 'next/link'
import Image from 'next/image'
import { Instagram, Facebook, MapPin } from 'lucide-react'
import { menuServices } from '@/data/menuServices'
import {
  BUSINESS_ADDRESS,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
  getBusinessAddressCityStateZip,
  getGoogleMapsBusinessSearchUrl,
} from '@/lib/siteConfig'

const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/summitflooring/', icon: Instagram },
  { name: 'Facebook', href: 'https://www.facebook.com/summitflooring', icon: Facebook },
]

const footerFlooringItems = [
  { name: 'Site-Finished Wood', href: '/flooring/site-finished-wood' },
  { name: 'Pre-Finished Wood', href: '/flooring/pre-finished-wood' },
  { name: 'Luxury Vinyl', href: '/flooring/luxury-vinyl' },
  { name: 'Laminate', href: '/flooring/laminate' },
]

const footerNavigation = {
  legal: [{ name: 'Policies & legal', href: '/policies' }],
}

/** Paths must match real App Router pages (see /service-areas/[slug], /services/*-denver). */
const footerLocalSeoLinks = [
  { name: 'Hardwood flooring Denver', href: '/services/hardwood-floor-installation-denver' },
  { name: 'Floor refinishing Lakewood', href: '/service-areas/lakewood' },
  { name: 'Flooring installer Aurora', href: '/service-areas/aurora' },
  { name: 'Service areas', href: '/service-areas' },
  { name: 'Free estimate', href: '/free-estimate' },
]

export function Footer() {
  return (
    <footer className="relative bg-primary text-white">
      {/* Gold accent top line */}
      <div className="h-px bg-gradient-to-r from-transparent via-secondary to-transparent" aria-hidden />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* Logo + tagline row */}
        <div className="mb-12 flex flex-col gap-8 border-b border-white/10 pb-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Image
              src="/assets/logoSummitFlooring.png"
              alt="Summit Flooring logo — hardwood and LVP flooring contractor in Denver, Colorado"
              width={200}
              height={200}
              className="mb-5 h-28 w-auto object-contain sm:h-36"
            />
            <p className="text-sm leading-relaxed text-white/65">
              Elegant, durable flooring installed with precision and care. Denver&apos;s trusted hardwood
              flooring experts serving medium to high-end homes across the metro area.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Licensed', 'Insured', '10+ Years'].map((badge) => (
                <span
                  key={badge}
                  className="border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white/80"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
          <div className="inline-block border border-secondary/30 px-5 py-4">
            <div className="text-secondary text-sm font-bold tracking-[0.15em]">★★★★★ GOOGLE REVIEWS</div>
            <div className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-white/60">
              Hardwood Flooring Specialists
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {/* Services */}
          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-secondary">Services</h4>
            <div className="mb-4 h-px w-8 bg-secondary/50" aria-hidden />
            <ul className="m-0 list-none space-y-2.5 p-0">
              {menuServices.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-secondary"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Flooring */}
          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-secondary">Flooring</h4>
            <div className="mb-4 h-px w-8 bg-secondary/50" aria-hidden />
            <ul className="m-0 list-none space-y-2.5 p-0">
              {footerFlooringItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-secondary"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-secondary">Contact Us</h4>
            <div className="mb-4 h-px w-8 bg-secondary/50" aria-hidden />
            <div className="space-y-4 text-sm">
              <div>
                <strong className="mb-1 flex items-center gap-1.5 text-white">
                  <MapPin className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
                  Address
                </strong>
                <address className="not-italic text-white/65">
                  {BUSINESS_ADDRESS.streetAddress}
                  <br />
                  {getBusinessAddressCityStateZip()}
                </address>
                <a
                  href={getGoogleMapsBusinessSearchUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-xs font-semibold text-secondary hover:underline"
                >
                  Open in Google Maps
                </a>
              </div>
              <div>
                <strong className="mb-1 block text-white">Phone:</strong>
                <a href={SITE_PHONE_TEL} className="text-secondary hover:underline">
                  {SITE_PHONE_DISPLAY}
                </a>
              </div>
              <div>
                <strong className="mb-1 block text-white">Email:</strong>
                <a href="mailto:contact@summit-flooring.com" className="text-secondary hover:underline">
                  contact@summit-flooring.com
                </a>
              </div>
              <div>
                <strong className="mb-2 block text-white">Follow us:</strong>
                <div className="flex gap-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center border border-white/15 text-white transition-colors hover:border-secondary hover:bg-secondary/10 hover:text-secondary"
                      aria-label={social.name}
                    >
                      <social.icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <div className="mb-6">
            <h4 className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-secondary">
              Popular local searches
            </h4>
            <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0">
              {footerLocalSeoLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-white/55 transition-colors hover:text-secondary"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
            <p className="text-xs text-white/50">
              &copy; {new Date().getFullYear()} Summit Flooring. All rights reserved.
            </p>
            <div className="flex gap-6">
              {footerNavigation.legal.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-xs text-white/45 transition-colors hover:text-secondary"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
