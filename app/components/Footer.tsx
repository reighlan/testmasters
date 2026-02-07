import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';

const COURSE_LINKS = [
  { label: 'SAT Prep - Houston', href: '/sat/texas/Houston' },
  { label: 'SAT Live Online', href: '/sat/live-online-course' },
  { label: 'SAT On-Demand', href: '/sat/on-demand-online-course' },
  { label: 'PE Civil - Houston', href: '/pe-civil/texas/Houston' },
  { label: 'FE Civil - Houston', href: '/fe-civil/texas/Houston' },
  { label: 'All Online Courses', href: '/online-courses' },
];

const COMPARE_LINKS = [
  { label: 'vs. Kaplan', href: '/compare/testmasters-vs-kaplan' },
  { label: 'vs. Princeton Review', href: '/compare/testmasters-vs-princeton-review' },
  { label: 'vs. Khan Academy', href: '/compare/testmasters-vs-khan-academy' },
  { label: 'vs. All Competitors', href: '/compare/testmasters-vs-all' },
];

export default function Footer() {
  return (
    <footer className="tm-gradient text-white">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg tm-gradient-red flex items-center justify-center text-white font-bold text-sm">
                TM
              </div>
              <span className="text-lg font-bold font-heading">TestMasters</span>
            </div>
            <p className="text-sm text-white/70 font-body mb-4">
              TestMasters Educational Services has been helping students succeed on standardized tests since 1991.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-white/70">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>13100 Southwest Freeway, Sugar Land, TX 77478</span>
              </div>
              <a href="tel:2812767777" className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                <span>(281) 276-7777</span>
              </a>
              <a href="tel:8009103926" className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                <span>(800) 910-3926</span>
              </a>
            </div>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-sm font-semibold font-heading uppercase tracking-wider mb-4">Courses</h3>
            <nav className="space-y-2">
              {COURSE_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-white/70 hover:text-white transition-colors font-body"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Compare */}
          <div>
            <h3 className="text-sm font-semibold font-heading uppercase tracking-wider mb-4">Compare</h3>
            <nav className="space-y-2">
              {COMPARE_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-white/70 hover:text-white transition-colors font-body"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold font-heading uppercase tracking-wider mb-4">Resources</h3>
            <nav className="space-y-2">
              <a href="https://student.testmasters.com" className="block text-sm text-white/70 hover:text-white transition-colors font-body">
                Student Login
              </a>
              <a href="https://www.testmasters.com/About/Testimonials" className="block text-sm text-white/70 hover:text-white transition-colors font-body">
                Testimonials
              </a>
              <a href="https://www.testmasters.com/About/ScoreGuarantees" className="block text-sm text-white/70 hover:text-white transition-colors font-body">
                Score Guarantees
              </a>
              <a href="https://www.testmasters.com/About/Press" className="block text-sm text-white/70 hover:text-white transition-colors font-body">
                Press
              </a>
            </nav>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/20 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/50 font-body">
            &copy; 1991&ndash;2026 TestMasters Educational Services, Inc. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-white/50">
            <a href="https://www.testmasters.com/CopyrightTermsofUse" className="hover:text-white transition-colors font-body">Terms</a>
            <a href="https://www.testmasters.com/sitemap" className="hover:text-white transition-colors font-body">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
