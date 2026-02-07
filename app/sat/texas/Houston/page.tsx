import type { Metadata } from 'next';
import { satHoustonOptions, groupDiscounts } from '@/data/courses';
import CourseCard from '@/app/components/CourseCard';
import { Award, Phone, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'SAT & PSAT Prep Course Options in Houston, TX',
  description:
    'TestMasters Houston SAT & PSAT prep courses: in-person classroom ($899), live online ($699), on-demand ($699), and private tutoring. 200-point score increase guarantee.',
};

export default function SATHoustonPage() {
  return (
    <>
      {/* Hero */}
      <section className="tm-hero py-12 md:py-20">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="tm-badge tm-badge-gold mb-3">Houston, TX</div>
            <h1 className="text-3xl md:text-5xl font-bold font-heading text-white mb-4">
              Houston SAT &amp; PSAT Prep Course Options
            </h1>
            <p className="text-lg text-white/80 font-body mb-6">
              Choose the format that works best for you. All courses include our 200-point score increase guarantee,
              1,200+ pages of materials, and practice exams with computerized feedback.
            </p>
            <div className="flex items-center gap-4 text-white/70 text-sm font-body">
              <span className="flex items-center gap-1"><Award className="w-4 h-4" /> 200-Point Guarantee</span>
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> 6 Houston Locations</span>
            </div>
          </div>
        </div>
      </section>

      {/* Course Options */}
      <section className="tm-section">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-[var(--tm-navy)] mb-8 text-center">
            Four Ways to Prepare
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {satHoustonOptions.map((course, i) => (
              <CourseCard key={course.name} course={course} featured={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* Group Discounts */}
      <section className="tm-section tm-section-alt">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-6">Group Discounts</h2>
            <p className="text-[var(--tm-text-light)] font-body mb-6">
              Enroll with friends and save! Group members must enroll in courses starting the same week.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {groupDiscounts.map((d) => (
                <div key={d.size} className="tm-card p-4 text-center">
                  <div className="text-lg font-bold text-[var(--tm-red)] font-heading">{d.discount}</div>
                  <div className="text-sm text-[var(--tm-text-light)] font-body">{d.size}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="tm-section">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-6 text-center">
              What Makes TestMasters Different
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="tm-card p-6">
                <h3 className="font-bold font-heading text-[var(--tm-navy)] mb-2">Specialized Instructors</h3>
                <p className="text-sm text-[var(--tm-text-light)] font-body">
                  Each instructor teaches one subject area repeatedly, creating deep expertise. Students typically
                  have three or four different teachers per course, each a specialist in their subject.
                </p>
              </div>
              <div className="tm-card p-6">
                <h3 className="font-bold font-heading text-[var(--tm-navy)] mb-2">Engaging Classes</h3>
                <p className="text-sm text-[var(--tm-text-light)] font-body">
                  Our classes are designed to be fun and exciting through humor, technology, and personality
                  to keep students focused and engaged throughout each 3-hour session.
                </p>
              </div>
              <div className="tm-card p-6">
                <h3 className="font-bold font-heading text-[var(--tm-navy)] mb-2">Comprehensive Coverage</h3>
                <p className="text-sm text-[var(--tm-text-light)] font-body">
                  Complete Math and Reading/Writing coverage aligned with the current Digital SAT format.
                  Over 1,200 pages of course materials included with every course.
                </p>
              </div>
              <div className="tm-card p-6">
                <h3 className="font-bold font-heading text-[var(--tm-navy)] mb-2">Serving Houston 25+ Years</h3>
                <p className="text-sm text-[var(--tm-text-light)] font-body">
                  Serving Bellaire, West University, Clear Lake, Katy, Kingwood, Klein, Memorial,
                  Sugar Land, The Woodlands, and more for over 25 years.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="tm-section tm-gradient-red text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold font-heading mb-4">Ready to Get Started?</h2>
          <p className="text-white/80 font-body mb-6 max-w-xl mx-auto">
            Contact us today or enroll online. Our team is here to help you choose the right course.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:2812767777" className="tm-btn bg-white text-[var(--tm-red)] hover:bg-gray-100 flex items-center gap-2">
              <Phone className="w-4 h-4" /> (281) 276-7777
            </a>
            <a href="tel:8009103926" className="tm-btn bg-white/10 text-white border border-white/30 hover:bg-white/20">
              Toll Free: (800) 910-3926
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
