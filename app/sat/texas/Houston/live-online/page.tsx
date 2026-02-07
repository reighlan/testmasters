import type { Metadata } from 'next';
import { satLiveOnlineSchedules, groupDiscounts } from '@/data/courses';
import { Monitor, Calendar, Clock, Award, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Digital SAT & PSAT Live Online Zoom Course - Houston, TX',
  description:
    'TestMasters Digital SAT & PSAT Live Online Zoom Classroom Course for Houston, TX. $699 per student, 10 sessions, 200-point guarantee. Books shipped via FedEx.',
};

export default function SATLiveOnlineHoustonPage() {
  return (
    <>
      <section className="tm-hero py-12 md:py-16">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="tm-badge tm-badge-gold mb-3">Live Online via Zoom</div>
            <h1 className="text-3xl md:text-4xl font-bold font-heading text-white mb-4">
              Digital SAT &amp; PSAT Live Online Zoom Classroom Course
            </h1>
            <p className="text-lg text-white/80 font-body">
              Houston, Texas &mdash; Live interactive instruction from home with the same materials and
              200-point guarantee as our in-person course. Books shipped via FedEx.
            </p>
          </div>
        </div>
      </section>

      {/* Quick info */}
      <section className="py-6 bg-white border-b border-gray-200">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-6 text-sm font-body">
            <span className="flex items-center gap-1.5"><Monitor className="w-4 h-4 text-[var(--tm-red)]" /> Live via Zoom</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-[var(--tm-red)]" /> 10 sessions</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-[var(--tm-red)]" /> 3 hours each</span>
            <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-[var(--tm-red)]" /> $699/student</span>
            <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-[var(--tm-red)]" /> Friend referral: $50 off</span>
          </div>
        </div>
      </section>

      {/* Course Features */}
      <section className="tm-section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-6">Course Features</h2>
              <ul className="space-y-3">
                {[
                  'Live interactive Zoom classes with real-time Q&A',
                  '200-Point Score Increase Guarantee',
                  'All course materials shipped via FedEx',
                  '4 months of FREE Group Tutorials and Exam Club',
                  'Two practice exams with computerized feedback',
                  'Over 1,200 pages of course materials',
                  'Make-up options for missed classes',
                  'Same content as in-person classroom course',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-3 font-body">
                    <span className="text-[var(--tm-success)] font-bold">&#10003;</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-[var(--tm-text-light)] font-body mt-6">
                <strong>Note:</strong> The TestMasters Digital SAT Course and the TestMasters Digital PSAT Course
                are the same preparation class — the Digital SAT and Digital PSAT are virtually identical.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-6">Available Schedules</h2>
              <div className="space-y-3">
                {satLiveOnlineSchedules.map((s) => (
                  <div key={s.id} className="tm-card p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono text-[var(--tm-text-light)]">{s.id}</span>
                      <span className="text-lg font-bold text-[var(--tm-red)] font-heading">{s.price}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-body">
                      <Calendar className="w-4 h-4 text-[var(--tm-navy)]" />
                      <span className="font-semibold">{s.dates}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[var(--tm-text-light)] font-body mt-1">
                      <Clock className="w-4 h-4" />
                      <span>{s.schedule}</span>
                    </div>
                    <a
                      href={`https://www.testmasters.com/sat/Texas/Houston/SAT+%26+PSAT+Live+Online+Classroom+Course/HOU`}
                      className="tm-btn tm-btn-primary text-sm w-full mt-3 text-center"
                    >
                      Register Now
                    </a>
                  </div>
                ))}
              </div>
              <p className="text-sm text-[var(--tm-text-light)] font-body mt-4 text-center">
                More courses will be added shortly. Register early for timely book shipment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Group Discounts */}
      <section className="tm-section tm-section-alt">
        <div className="container">
          <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-6 text-center">Group Discounts</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {groupDiscounts.map((d) => (
              <div key={d.size} className="tm-card p-4 text-center">
                <div className="text-lg font-bold text-[var(--tm-red)] font-heading">{d.discount}</div>
                <div className="text-sm text-[var(--tm-text-light)] font-body">{d.size}</div>
              </div>
            ))}
          </div>
          <p className="text-sm text-[var(--tm-text-light)] font-body text-center mt-4 max-w-xl mx-auto">
            Group members must enroll in courses starting the same week (not necessarily identical courses).
            Full payment required 7 days before first class.
          </p>
        </div>
      </section>
    </>
  );
}
