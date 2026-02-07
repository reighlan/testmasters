'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, ShoppingCart } from 'lucide-react';

const NAV_ITEMS = [
  {
    label: 'SAT/PSAT',
    href: '/sat/texas/Houston',
    children: [
      { label: 'Houston Classroom Course', href: '/sat/texas/Houston/locations' },
      { label: 'Live Online Course', href: '/sat/live-online-course' },
      { label: 'On-Demand Course', href: '/sat/on-demand-online-course' },
      { label: 'Live Online Zoom (Houston)', href: '/sat/texas/Houston/live-online' },
    ],
  },
  {
    label: 'PE Civil',
    href: '#',
    children: [
      { label: 'Houston, TX', href: '/pe-civil/texas/Houston' },
      { label: 'San Antonio, TX', href: '/pe-civil/texas/San-Antonio' },
      { label: 'Dallas-Ft.Worth, TX', href: '/pe-civil/texas/Dallas-Ft.Worth' },
      { label: 'Miami, FL', href: '/pe-civil/florida/Miami' },
    ],
  },
  {
    label: 'FE Civil',
    href: '#',
    children: [
      { label: 'Houston, TX', href: '/fe-civil/texas/Houston' },
      { label: 'San Antonio, TX', href: '/fe-civil/texas/San-Antonio' },
      { label: 'Dallas-Ft.Worth, TX', href: '/fe-civil/texas/Dallas-Ft.Worth' },
      { label: 'Miami, FL', href: '/fe-civil/florida/Miami' },
    ],
  },
  { label: 'Online Courses', href: '/online-courses' },
  {
    label: 'Compare',
    href: '#',
    children: [
      { label: 'vs. Kaplan', href: '/compare/testmasters-vs-kaplan' },
      { label: 'vs. Princeton Review', href: '/compare/testmasters-vs-princeton-review' },
      { label: 'vs. Khan Academy', href: '/compare/testmasters-vs-khan-academy' },
      { label: 'vs. Kaplan + Princeton', href: '/compare/testmasters-vs-kaplan-princeton' },
      { label: 'vs. Princeton + Khan', href: '/compare/testmasters-vs-princeton-khan' },
      { label: 'vs. All Competitors', href: '/compare/testmasters-vs-all' },
    ],
  },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Top bar */}
      <div className="tm-gradient">
        <div className="container flex items-center justify-between py-2 text-white text-sm">
          <div className="flex items-center gap-4">
            <a href="tel:2812767777" className="flex items-center gap-1 hover:text-gray-200 transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span>(281) 276-7777</span>
            </a>
            <span className="hidden sm:inline text-white/60">|</span>
            <a href="tel:8009103926" className="hidden sm:flex items-center gap-1 hover:text-gray-200 transition-colors">
              <span>(800) 910-3926</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://student.testmasters.com" className="hover:text-gray-200 transition-colors">
              Student Login
            </a>
            <ShoppingCart className="w-4 h-4 cursor-pointer hover:text-gray-200 transition-colors" />
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container">
        <div className="flex items-center justify-between py-3">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 rounded-lg tm-gradient-red flex items-center justify-center text-white font-bold font-heading text-lg">
              TM
            </div>
            <div>
              <span className="text-xl font-bold font-heading text-[var(--tm-navy)]">TestMasters</span>
              <span className="hidden sm:block text-xs text-[var(--tm-text-light)] font-body">
                Educational Services
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="px-3 py-2 text-sm font-medium font-body text-[var(--tm-text)] hover:text-[var(--tm-red)] rounded-lg hover:bg-gray-50 transition-colors inline-flex items-center gap-1"
                >
                  {item.label}
                  {item.children && (
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </Link>
                {item.children && openDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-0 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-[var(--tm-text)] hover:bg-gray-50 hover:text-[var(--tm-red)] font-body transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/sat/texas/Houston"
              className="hidden md:inline-flex tm-btn tm-btn-primary text-sm"
            >
              Enroll Now
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-[var(--tm-text)] hover:text-[var(--tm-red)] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  className="block px-3 py-2 text-sm font-medium font-body text-[var(--tm-text)] hover:text-[var(--tm-red)] rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={() => !item.children && setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="pl-4 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-3 py-1.5 text-sm text-[var(--tm-text-light)] hover:text-[var(--tm-red)] font-body transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/sat/texas/Houston"
              className="block mx-3 tm-btn tm-btn-primary text-sm text-center"
              onClick={() => setMobileOpen(false)}
            >
              Enroll Now
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
