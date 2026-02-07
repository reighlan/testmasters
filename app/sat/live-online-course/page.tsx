import type { Metadata } from 'next';
import Link from 'next/link';
import { Monitor, Users, Award, BookOpen, Clock, ArrowRight, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Digital SAT Live Online Prep Course',
  description:
    'TestMasters Digital SAT Live Online Course — 200-point score increase guarantee, 100+ hours of prep, specialized instructors. Compare to Kaplan and Princeton Review.',
};

export default function SATLiveOnlinePage() {
  return (
    <>
      <section className="tm-hero py-12 md:py-20">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-bold font-heading text-white mb-4">
              TestMasters Digital SAT Live Online Prep Course
            </h1>
            <p className="text-lg text-white/80 font-body mb-6">
              The Digital SAT is the most important exam you will take in high school and is required by
              all universities for admission. TestMasters guarantees a minimum increase of 200 points on
              your Digital SAT score — more than any other test preparation company.
            </p>
            <a
              href="https://www.testmasters.com/sat/live-online-course"
              className="tm-btn tm-btn-primary text-base px-8"
            >
              Register for a Live Online SAT Course
            </a>
          </div>
        </div>
      </section>

      {/* What is Live Online */}
      <section className="tm-section">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-6">
              What is a Live Online Course?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-[var(--tm-text-light)] font-body mb-4">
                  The Live Online course combines classroom-equivalent instruction delivered remotely through
                  screen-sharing technology. You get the same materials and content as our classroom courses,
                  with the convenience of learning from home.
                </p>
                <ul className="space-y-2">
                  {[
                    'Same materials and content as classroom courses',
                    '200-point score increase guarantee included',
                    'Virtual classroom with instructor-student communication',
                    'Chat or microphone interaction during class',
                    'All notes, problems, and solutions visible online',
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm font-body">
                      <CheckCircle className="w-4 h-4 text-[var(--tm-success)] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="tm-card p-6">
                <h3 className="font-bold font-heading text-[var(--tm-navy)] mb-4">Course Format</h3>
                <div className="space-y-3 text-sm font-body">
                  <div className="flex items-center gap-2">
                    <Monitor className="w-5 h-5 text-[var(--tm-red)]" />
                    <span><strong>10 sessions</strong> of 3 hours each</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[var(--tm-red)]" />
                    <span>Meet <strong>2, 3, or 5 times per week</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[var(--tm-red)]" />
                    <span><strong>1,200+ pages</strong> of materials</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-[var(--tm-red)]" />
                    <span><strong>200-point</strong> score guarantee</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Differentiate */}
      <section className="tm-section tm-section-alt">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-6 text-center">
              How TestMasters Stands Out
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="tm-card p-6">
                <Users className="w-8 h-8 text-[var(--tm-red)] mb-3" />
                <h3 className="font-bold font-heading text-[var(--tm-navy)] mb-2">Teacher Specialization</h3>
                <p className="text-sm text-[var(--tm-text-light)] font-body">
                  Instructors teach one subject area repeatedly, creating deep expertise. Students typically
                  have three or four different teachers per course, each a specialist in their field.
                </p>
              </div>
              <div className="tm-card p-6">
                <Award className="w-8 h-8 text-[var(--tm-red)] mb-3" />
                <h3 className="font-bold font-heading text-[var(--tm-navy)] mb-2">Student Engagement</h3>
                <p className="text-sm text-[var(--tm-text-light)] font-body">
                  Our classes are designed to be fun and exciting through humor, technology, and personality
                  to maintain student focus and engagement throughout each session.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="tm-section">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-6 text-center">
              TestMasters vs. Competition
            </h2>
            <div className="overflow-x-auto">
              <table className="tm-comparison-table">
                <thead>
                  <tr>
                    <th>Criteria</th>
                    <th className="highlight-col">TestMasters</th>
                    <th>Kaplan</th>
                    <th>Princeton Review</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-semibold font-body">Hours of Instruction</td>
                    <td className="highlight-col font-body">100+*</td>
                    <td className="font-body">18</td>
                    <td className="font-body">36</td>
                  </tr>
                  <tr>
                    <td className="font-semibold font-body">Score Increase Guarantee</td>
                    <td className="highlight-col font-body font-bold text-[var(--tm-success)]">+200 points</td>
                    <td className="font-body">+10 points</td>
                    <td className="font-body">+150 points</td>
                  </tr>
                  <tr>
                    <td className="font-semibold font-body">Extra Help (FREE)</td>
                    <td className="highlight-col font-body font-bold text-[var(--tm-success)]">Yes</td>
                    <td className="font-body text-red-500">No</td>
                    <td className="font-body">Yes (limited)</td>
                  </tr>
                  <tr>
                    <td className="font-semibold font-body">Group Discount</td>
                    <td className="highlight-col font-body font-bold text-[var(--tm-success)]">Yes</td>
                    <td className="font-body text-red-500">No</td>
                    <td className="font-body text-red-500">No</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[var(--tm-text-light)] font-body mt-3">
              * 24 hours course instruction + 6 hours testing + 70+ hours extra help tutorials.
              Information obtained from publicly available sources. TestMasters does not guarantee validity of competitor information.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="tm-section tm-gradient text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold font-heading mb-4">Ready to Start?</h2>
          <p className="text-white/80 font-body mb-6 max-w-xl mx-auto">
            Register today and begin your journey to a higher SAT score.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.testmasters.com/sat/live-online-course"
              className="tm-btn bg-white text-[var(--tm-navy)] hover:bg-gray-100 font-bold"
            >
              Register Now
            </a>
            <Link href="/compare/testmasters-vs-all" className="tm-btn bg-white/10 text-white border border-white/30 hover:bg-white/20">
              See Full Comparison
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
