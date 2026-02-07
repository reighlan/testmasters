import type { Metadata } from 'next';
import { satHoustonLocations } from '@/data/courses';
import { MapPin, Clock, DollarSign, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'SAT Prep Course Locations in Houston, TX',
  description:
    'Find a TestMasters Digital SAT & PSAT Live In-Person Classroom Course near you in Houston. 6 convenient locations: Bellaire/Galleria, CyFair, Katy, Klein/Tomball, Memorial, Southwest Houston.',
};

export default function SATLocationsPage() {
  return (
    <>
      <section className="tm-hero py-12 md:py-16">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="tm-badge tm-badge-gold mb-3">In-Person Classroom</div>
            <h1 className="text-3xl md:text-4xl font-bold font-heading text-white mb-4">
              Houston SAT Prep Course Locations
            </h1>
            <p className="text-lg text-white/80 font-body">
              Digital SAT &amp; PSAT Live In-Person Classroom Course — 10 classes of 3 hours each in a
              traditional live classroom format.
            </p>
          </div>
        </div>
      </section>

      {/* Quick facts */}
      <section className="py-6 bg-white border-b border-gray-200">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-[var(--tm-red)]" />
              <span className="font-bold font-heading text-[var(--tm-navy)]">$899</span>
              <span className="text-sm text-[var(--tm-text-light)] font-body">per student (books included)</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[var(--tm-red)]" />
              <span className="text-sm text-[var(--tm-text-light)] font-body">10 classes &times; 3 hours</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[var(--tm-red)]" />
              <span className="text-sm text-[var(--tm-text-light)] font-body">200-Point Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="tm-section">
        <div className="container">
          <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-8 text-center">
            6 Convenient Houston Area Locations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {satHoustonLocations.map((loc) => (
              <div key={loc.code} className="tm-card p-6 group cursor-pointer">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[var(--tm-red)]/10 flex items-center justify-center text-[var(--tm-red)] font-bold font-heading text-sm">
                    {loc.code}
                  </div>
                  <h3 className="font-bold font-heading text-[var(--tm-navy)] group-hover:text-[var(--tm-red)] transition-colors">
                    {loc.name}
                  </h3>
                </div>
                <p className="text-sm text-[var(--tm-text-light)] font-body flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> {loc.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Features */}
      <section className="tm-section tm-section-alt">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-6 text-center">
              What&apos;s Included
            </h2>
            <div className="tm-card p-8">
              <ul className="space-y-3">
                {[
                  '200-Point Score Increase Guarantee',
                  'Over 1,200 pages of course materials',
                  'Two Digital SAT practice exams with computerized feedback',
                  'Current Digital SAT format alignment',
                  'Complete Math and Reading/Writing coverage',
                  'Flexible makeup classes at any location',
                  'FREE Unlimited Weekly Exam Club Sessions for Four Months',
                  'FREE Unlimited Weekly Group Tutorials for Four Months',
                  'Group discounts available (up to $100 per person)',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 font-body">
                    <span className="text-[var(--tm-success)] font-bold">&#10003;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Alternative Options */}
      <section className="tm-section">
        <div className="container text-center">
          <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-4">
            Prefer a Different Format?
          </h2>
          <p className="text-[var(--tm-text-light)] font-body mb-6">
            We also offer Live Online Zoom, On-Demand Video Streaming, and Private 1-on-1 Tutoring.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="/sat/texas/Houston/live-online" className="tm-btn tm-btn-outline text-sm">Live Online Zoom ($699)</a>
            <a href="/sat/on-demand-online-course" className="tm-btn tm-btn-outline text-sm">On-Demand ($699)</a>
            <a href="/sat/texas/Houston" className="tm-btn tm-btn-outline text-sm">All Options</a>
          </div>
        </div>
      </section>
    </>
  );
}
