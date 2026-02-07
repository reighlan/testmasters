import type { Metadata } from 'next';
import Link from 'next/link';
import { Monitor, Play, GraduationCap, Wrench, BookOpen, ArrowRight, DollarSign } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Online Test Preparation Courses',
  description:
    'TestMasters online test preparation courses: SAT, PSAT, ACT, PE Civil, FE Civil, GMAT, GRE, LSAT, and more. On-demand HD streaming and live interactive online courses.',
};

const COURSE_CATEGORIES = [
  {
    title: 'College Admissions',
    icon: GraduationCap,
    courses: [
      { name: 'Digital SAT / PSAT Live Online', href: '/sat/live-online-course', price: '$699' },
      { name: 'Digital SAT / PSAT On-Demand', href: '/sat/on-demand-online-course', price: '$699' },
      { name: 'ACT Live Online', href: '#', price: 'See website' },
      { name: 'ACT On-Demand', href: '#', price: 'See website' },
    ],
  },
  {
    title: 'Professional Engineering',
    icon: Wrench,
    courses: [
      { name: 'FE-CBT Civil Live Online', href: '/fe-civil/texas/Houston', price: '$1,299' },
      { name: 'FE-CBT Civil On-Demand', href: '/fe-civil/texas/Houston', price: '$999' },
      { name: 'PE Civil Live Online', href: '/pe-civil/texas/Houston', price: 'Contact' },
      { name: 'PE Civil On-Demand', href: '/pe-civil/texas/Houston', price: 'Contact' },
    ],
  },
  {
    title: 'Graduate School Admissions',
    icon: BookOpen,
    courses: [
      { name: 'GMAT', href: '#', price: 'See website' },
      { name: 'GRE', href: '#', price: 'See website' },
      { name: 'LSAT', href: '#', price: 'See website' },
      { name: 'TOEFL', href: '#', price: 'See website' },
    ],
  },
  {
    title: 'K-8th Grade',
    icon: GraduationCap,
    courses: [
      { name: 'ISEE Upper Level', href: '#', price: 'See website' },
      { name: 'ISEE Middle Level', href: '#', price: 'See website' },
      { name: 'ISEE Lower Level', href: '#', price: 'See website' },
      { name: 'HSPT', href: '#', price: 'See website' },
    ],
  },
];

export default function OnlineCoursesPage() {
  return (
    <>
      <section className="tm-hero py-12 md:py-20">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-bold font-heading text-white mb-4">
              Online Test Preparation Courses
            </h1>
            <p className="text-lg text-white/80 font-body mb-6">
              TestMasters offers on-demand HD streaming and live interactive online courses. Same number of
              instructional hours, identical course materials, and same score increase guarantees as our
              classroom options.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { icon: Play, text: 'Watch classes multiple times' },
              { icon: Monitor, text: 'Review content as needed' },
              { icon: GraduationCap, text: 'Learn from home' },
              { icon: DollarSign, text: '$200 off second course' },
            ].map((b) => (
              <div key={b.text} className="flex flex-col items-center gap-2">
                <b.icon className="w-6 h-6 text-[var(--tm-red)]" />
                <span className="text-sm font-body text-[var(--tm-text)]">{b.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="tm-section">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {COURSE_CATEGORIES.map((cat) => (
              <div key={cat.title} className="tm-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <cat.icon className="w-8 h-8 text-[var(--tm-red)]" />
                  <h2 className="text-xl font-bold font-heading text-[var(--tm-navy)]">{cat.title}</h2>
                </div>
                <div className="space-y-3">
                  {cat.courses.map((course) => (
                    <Link
                      key={course.name}
                      href={course.href}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                    >
                      <span className="font-body text-sm text-[var(--tm-text)] group-hover:text-[var(--tm-red)] transition-colors">
                        {course.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[var(--tm-navy)] font-body">{course.price}</span>
                        <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[var(--tm-red)] transition-colors" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bundle CTA */}
      <section className="tm-section tm-section-alt">
        <div className="container">
          <div className="tm-card p-8 text-center max-w-2xl mx-auto border-2 border-[var(--tm-gold)]">
            <div className="tm-badge tm-badge-gold mb-3">Special Offer</div>
            <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-3">
              Bundle &amp; Save $200
            </h2>
            <p className="text-[var(--tm-text-light)] font-body mb-4">
              Take $200 off the second or lower-priced on-demand online course when you enroll in two courses simultaneously.
            </p>
            <a href="tel:2812767777" className="tm-btn tm-btn-primary">Call to Enroll: (281) 276-7777</a>
          </div>
        </div>
      </section>
    </>
  );
}
