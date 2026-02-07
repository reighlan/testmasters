import type { CourseOption } from '@/data/courses';
import { serviceAreas } from '@/data/courses';
import CourseCard from './CourseCard';
import { Award, Phone, MapPin, BookOpen } from 'lucide-react';

interface EngineeringCoursePageProps {
  examType: 'PE Civil' | 'FE-CBT Civil';
  examSlug: 'pe-civil' | 'fe-civil';
  city: string;
  state: string;
  stateAbbrev: string;
  courses: CourseOption[];
}

export default function EngineeringCoursePage({
  examType,
  examSlug,
  city,
  state,
  stateAbbrev,
  courses,
}: EngineeringCoursePageProps) {
  const areas = serviceAreas[city] || [];
  const cityDisplay = city.replace(/-/g, ' ');

  return (
    <>
      <section className="tm-hero py-12 md:py-16">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="tm-badge tm-badge-gold mb-3">{cityDisplay}, {stateAbbrev}</div>
            <h1 className="text-3xl md:text-4xl font-bold font-heading text-white mb-4">
              {examType} Engineering Exam Prep Course Options
            </h1>
            <p className="text-lg text-white/80 font-body">
              {cityDisplay}, {state} &mdash; Exhaustive preparation for the {examType} Engineering Exam
              with experienced, dynamic instructors and a pass guarantee.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-6 bg-white border-b border-gray-200">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-6 text-sm font-body">
            <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-[var(--tm-red)]" /> Pass Guarantee</span>
            <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4 text-[var(--tm-red)]" /> Comprehensive Materials</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-[var(--tm-red)]" /> Serving {cityDisplay} Area</span>
          </div>
        </div>
      </section>

      {/* Course Options */}
      <section className="tm-section">
        <div className="container">
          <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-8 text-center">
            Course Options in {cityDisplay}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {courses.map((course, i) => (
              <CourseCard key={course.name} course={course} featured={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* Why TestMasters */}
      <section className="tm-section tm-section-alt">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-6 text-center">
              Why Choose TestMasters for {examType}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'Experienced Instructors', desc: 'Highly experienced, dynamic instructors who specialize in engineering exam preparation.' },
                { title: 'Unique Strategies', desc: 'Unique and highly effective strategies not taught anywhere else in the industry.' },
                { title: 'Pass Guarantee', desc: 'We stand behind our course with a guarantee of passing on all course formats.' },
                { title: 'Comprehensive Coverage', desc: 'Exhaustive preparation covering all exam topics with extensive course materials.' },
              ].map((item) => (
                <div key={item.title} className="tm-card p-5">
                  <h3 className="font-bold font-heading text-[var(--tm-navy)] mb-1 text-sm">{item.title}</h3>
                  <p className="text-sm text-[var(--tm-text-light)] font-body">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Area */}
      {areas.length > 0 && (
        <section className="tm-section">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl font-bold font-heading text-[var(--tm-navy)] mb-4">
                Serving {cityDisplay} and Surrounding Areas
              </h2>
              <p className="text-sm text-[var(--tm-text-light)] font-body mb-6">
                TestMasters has been serving the {cityDisplay} area for over 25 years, including:
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {areas.map((area) => (
                  <span key={area} className="tm-badge tm-badge-blue">{area}</span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="tm-section tm-gradient text-white">
        <div className="container text-center">
          <h2 className="text-2xl font-bold font-heading mb-4">Get Started Today</h2>
          <p className="text-white/80 font-body mb-6">
            Contact us for more information about {examType} exam prep in {cityDisplay}.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:2812767777" className="tm-btn bg-white text-[var(--tm-navy)] hover:bg-gray-100 flex items-center gap-2">
              <Phone className="w-4 h-4" /> (281) 276-7777
            </a>
            <a href="tel:8009103926" className="tm-btn bg-white/10 text-white border border-white/30 hover:bg-white/20">
              (800) 910-3926
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
