import Link from 'next/link';
import type { Metadata } from 'next';
import { GraduationCap, Monitor, Users, MapPin, Award, Clock, ArrowRight, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'TestMasters - SAT, PE & FE Exam Prep Courses | Score Improvement Guarantee',
  description:
    'TestMasters offers industry-leading SAT, PE Civil, and FE Civil exam prep courses with a 200-point score increase guarantee. In-person, live online, and on-demand options.',
};

const STATS = [
  { value: '200+', label: 'Point Score Guarantee', icon: Award },
  { value: '30+', label: 'Years of Experience', icon: Clock },
  { value: '1,200+', label: 'Pages of Materials', icon: GraduationCap },
  { value: '100+', label: 'Hours of Prep Available', icon: Monitor },
];

const COURSE_CATEGORIES = [
  {
    title: 'SAT & PSAT Prep',
    description: 'Comprehensive Digital SAT preparation with specialized instructors and a 200-point score increase guarantee.',
    href: '/sat/texas/Houston',
    icon: GraduationCap,
    features: ['In-Person Classroom', 'Live Online Zoom', 'On-Demand Streaming', '1-on-1 Tutoring'],
  },
  {
    title: 'PE Civil Engineering',
    description: 'Exhaustive preparation for the PE Civil Engineering Exam with a pass guarantee.',
    href: '/pe-civil/texas/Houston',
    icon: Users,
    features: ['Live Online', 'On-Demand', 'Custom Corporate'],
  },
  {
    title: 'FE Civil Engineering',
    description: 'Intensive FE-CBT Civil Engineering exam prep with unique strategies and a pass guarantee.',
    href: '/fe-civil/texas/Houston',
    icon: Monitor,
    features: ['Live Online ($1,299)', 'On-Demand ($999)', 'Custom Corporate'],
  },
];

const LOCATIONS = [
  { city: 'Houston, TX', courses: ['SAT', 'PE Civil', 'FE Civil'], href: '/sat/texas/Houston' },
  { city: 'San Antonio, TX', courses: ['PE Civil', 'FE Civil'], href: '/pe-civil/texas/San-Antonio' },
  { city: 'Dallas-Ft.Worth, TX', courses: ['PE Civil', 'FE Civil'], href: '/pe-civil/texas/Dallas-Ft.Worth' },
  { city: 'Miami, FL', courses: ['PE Civil', 'FE Civil'], href: '/pe-civil/florida/Miami' },
  { city: 'Online (Nationwide)', courses: ['SAT', 'PE Civil', 'FE Civil'], href: '/online-courses' },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="tm-hero py-16 md:py-24">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="tm-badge tm-badge-gold mb-4">Since 1991</div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6 leading-tight">
              Achieve Your Best Score with TestMasters
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-body mb-8 leading-relaxed">
              Industry-leading exam preparation for SAT, PSAT, PE Civil, and FE Civil exams.
              Our 200-point score increase guarantee is backed by 30+ years of proven results.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/sat/texas/Houston" className="tm-btn tm-btn-primary text-base px-8">
                Explore SAT Courses
              </Link>
              <Link href="/online-courses" className="tm-btn bg-white/10 text-white border border-white/30 hover:bg-white/20">
                View Online Options
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-8 h-8 text-[var(--tm-red)] mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold font-heading text-[var(--tm-navy)]">{stat.value}</div>
                <div className="text-sm text-[var(--tm-text-light)] font-body">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Categories */}
      <section className="tm-section">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-[var(--tm-navy)] mb-4">
              Our Exam Prep Courses
            </h2>
            <p className="text-lg text-[var(--tm-text-light)] font-body max-w-2xl mx-auto">
              Choose from multiple formats — in-person, live online, or on-demand — each backed by our score improvement guarantee.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {COURSE_CATEGORIES.map((cat) => (
              <Link href={cat.href} key={cat.title} className="tm-card p-8 group">
                <cat.icon className="w-10 h-10 text-[var(--tm-red)] mb-4" />
                <h3 className="text-xl font-bold font-heading text-[var(--tm-navy)] mb-3 group-hover:text-[var(--tm-red)] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-sm text-[var(--tm-text-light)] font-body mb-4">{cat.description}</p>
                <ul className="space-y-1.5 mb-4">
                  {cat.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm font-body">
                      <CheckCircle className="w-4 h-4 text-[var(--tm-success)]" />
                      {f}
                    </li>
                  ))}
                </ul>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--tm-red)] font-body group-hover:gap-2 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why TestMasters */}
      <section className="tm-section tm-section-alt">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-[var(--tm-navy)] mb-8 text-center">
              Why Students Choose TestMasters
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'Specialized Instructors', desc: 'Each instructor teaches one subject area repeatedly, building deep expertise. Students typically have 3-4 different teachers per course, each a specialist in their field.' },
                { title: '200-Point Guarantee', desc: 'We guarantee a minimum increase of 200 points on your Digital SAT score — more than any other test preparation company.' },
                { title: 'Unlimited Extra Help', desc: 'Free unlimited weekly exam club sessions and group tutorials for four months. No other company offers this level of ongoing support.' },
                { title: 'Proven Track Record', desc: 'Over 30 years of experience helping thousands of students succeed. Record numbers of perfect scorers year after year.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-[var(--tm-red)]/10 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-[var(--tm-red)]" />
                  </div>
                  <div>
                    <h3 className="font-bold font-heading text-[var(--tm-navy)] mb-1">{item.title}</h3>
                    <p className="text-sm text-[var(--tm-text-light)] font-body">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Comparison CTA */}
      <section className="tm-section bg-white">
        <div className="container">
          <div className="tm-card p-8 md:p-12 text-center tm-gradient text-white">
            <h2 className="text-3xl font-bold font-heading mb-4">
              See How TestMasters Compares
            </h2>
            <p className="text-white/80 font-body mb-8 max-w-2xl mx-auto">
              Objective, data-driven comparisons against Kaplan, Princeton Review, Khan Academy, and more.
              See the features, pricing, and guarantees side by side.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Kaplan', 'Princeton Review', 'Khan Academy', 'All Competitors'].map((name) => (
                <Link
                  key={name}
                  href={`/compare/testmasters-vs-${name.toLowerCase().replace(/ /g, '-')}`}
                  className="tm-btn bg-white/10 text-white border border-white/30 hover:bg-white/20 text-sm"
                >
                  vs. {name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="tm-section tm-section-alt">
        <div className="container">
          <h2 className="text-3xl font-bold font-heading text-[var(--tm-navy)] mb-8 text-center">
            Available Locations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {LOCATIONS.map((loc) => (
              <Link href={loc.href} key={loc.city} className="tm-card p-5 group">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="w-5 h-5 text-[var(--tm-red)]" />
                  <span className="font-bold font-heading text-[var(--tm-navy)] group-hover:text-[var(--tm-red)] transition-colors">
                    {loc.city}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {loc.courses.map((c) => (
                    <span key={c} className="tm-badge tm-badge-blue text-[0.65rem]">{c}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
