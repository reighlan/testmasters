import type { Metadata } from 'next';
import { Award, Play, Clock, Monitor, BookOpen, Headphones, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Digital SAT On-Demand Online Course',
  description:
    'TestMasters Digital SAT On-Demand Course - $699. Stream 30 hours of HD video lessons anytime, anywhere. 120-day access, 200-point guarantee, 1,200+ pages of materials.',
};

export default function SATOnDemandPage() {
  return (
    <>
      <section className="tm-hero py-12 md:py-20">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="tm-badge tm-badge-gold mb-3">On-Demand Streaming</div>
            <h1 className="text-3xl md:text-5xl font-bold font-heading text-white mb-4">
              TestMasters Digital SAT On-Demand Prep Course
            </h1>
            <p className="text-lg text-white/80 font-body mb-6">
              A great solution for students with busy schedules. Stream 30 hours of HD lectures anytime,
              anywhere — with the same 200-point score increase guarantee.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.testmasters.com/sat/on-demand-online-course"
                className="tm-btn tm-btn-primary text-base px-8"
              >
                Register Today &mdash; $699
              </a>
            </div>
            <p className="text-sm text-white/60 font-body mt-3">
              Registration by 6 PM EST includes free expedited shipping (continental U.S.)
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="tm-section">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Play,
                title: 'Stream Anytime, Anywhere',
                desc: 'Watch classes on your schedule from any device with high-speed internet. Pause, rewind, and rewatch as many times as you need.',
              },
              {
                icon: Monitor,
                title: '120-Day Unlimited Access',
                desc: 'Full access to all 10 classes for 120 days with a one-year activation window. Watch from desktops, laptops, tablets, and smartphones.',
              },
              {
                icon: BookOpen,
                title: '1,200+ Pages of Materials',
                desc: 'Comprehensive course materials shipped via FedEx, including the Official College Board Digital SAT Study Guide with 4 practice exams.',
              },
            ].map((f) => (
              <div key={f.title} className="tm-card p-6 text-center">
                <f.icon className="w-10 h-10 text-[var(--tm-red)] mx-auto mb-4" />
                <h3 className="text-lg font-bold font-heading text-[var(--tm-navy)] mb-2">{f.title}</h3>
                <p className="text-sm text-[var(--tm-text-light)] font-body">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="tm-section tm-section-alt">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-6 text-center">
              Everything That&apos;s Included
            </h2>
            <div className="tm-card p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'TestMasters Digital SAT lesson plan',
                  'Digital SAT prep manual (shipped FedEx)',
                  'Official College Board Study Guide (4 practice exams)',
                  'Computerized test grading with analysis',
                  'Email support for questions',
                  'Technical support availability',
                  'Four months live online extra help access',
                  '120-day course access (1-year activation)',
                  '200-Point Score Increase Guarantee',
                  'Watch classes multiple times with different instructors',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 font-body text-sm">
                    <span className="text-[var(--tm-success)] font-bold shrink-0">&#10003;</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bundle Offer */}
      <section className="tm-section">
        <div className="container">
          <div className="tm-card p-8 text-center max-w-2xl mx-auto border-2 border-[var(--tm-gold)]">
            <div className="tm-badge tm-badge-gold mb-3">Special Offer</div>
            <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-3">
              Save $200 on a Second Course
            </h2>
            <p className="text-[var(--tm-text-light)] font-body mb-4">
              Enroll simultaneously in the ACT On-Demand course and get $200 off the second or lower-priced course.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="tm-section tm-section-alt">
        <div className="container text-center">
          <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-6">Student Success Stories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {['Kerols Farg', 'Olayiwola Olusanya', 'Naina Kurup', 'Sanaa Lee'].map((name) => (
              <div key={name} className="tm-card p-4 text-center">
                <div className="w-16 h-16 rounded-full bg-[var(--tm-navy)]/10 mx-auto mb-2 flex items-center justify-center">
                  <span className="text-xl font-bold text-[var(--tm-navy)]">{name.charAt(0)}</span>
                </div>
                <p className="text-sm font-semibold font-body">{name}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-[var(--tm-text-light)] font-body mt-4">
            Featured TestMasters SAT success stories
          </p>
        </div>
      </section>
    </>
  );
}
