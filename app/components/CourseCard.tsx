import Link from 'next/link';
import type { CourseOption } from '@/data/courses';
import { Check, Star } from 'lucide-react';

export default function CourseCard({ course, featured }: { course: CourseOption; featured?: boolean }) {
  return (
    <div className={`tm-card p-6 flex flex-col ${featured ? 'ring-2 ring-[var(--tm-red)] relative' : ''}`}>
      {featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="tm-badge tm-badge-red bg-[var(--tm-red)] text-white px-3 py-1 flex items-center gap-1">
            <Star className="w-3 h-3" /> Most Popular
          </span>
        </div>
      )}
      <h3 className="text-lg font-bold font-heading text-[var(--tm-navy)] mb-2">{course.name}</h3>
      <p className="text-sm text-[var(--tm-text-light)] font-body mb-4">{course.format}</p>
      <div className="mb-4">
        <span className="text-3xl font-bold text-[var(--tm-red)] font-heading">{course.price}</span>
        {course.priceNote && (
          <span className="text-sm text-[var(--tm-text-light)] ml-2 font-body">{course.priceNote}</span>
        )}
      </div>
      <div className="tm-badge tm-badge-green mb-4">{course.guarantee}</div>
      <ul className="space-y-2 mb-6 flex-1">
        {course.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-sm font-body">
            <Check className="w-4 h-4 text-[var(--tm-success)] shrink-0 mt-0.5" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      {course.bonuses && course.bonuses.length > 0 && (
        <div className="bg-blue-50 rounded-lg p-3 mb-4">
          <p className="text-xs font-semibold text-[var(--tm-navy)] uppercase tracking-wide mb-1">Included Bonuses:</p>
          {course.bonuses.map((bonus, i) => (
            <p key={i} className="text-xs text-[var(--tm-accent)] font-body">{bonus}</p>
          ))}
        </div>
      )}
      <Link href={course.ctaHref} className={`tm-btn ${featured ? 'tm-btn-primary' : 'tm-btn-secondary'} w-full text-center`}>
        {course.cta}
      </Link>
    </div>
  );
}
