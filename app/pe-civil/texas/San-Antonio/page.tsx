import type { Metadata } from 'next';
import { getPECivilOptions } from '@/data/courses';
import EngineeringCoursePage from '@/app/components/EngineeringCoursePage';

export const metadata: Metadata = {
  title: 'PE Civil Engineering Exam Prep - San Antonio, TX',
  description: 'TestMasters PE Civil Engineering exam prep courses in San Antonio, TX. Live online, on-demand, and custom corporate options with a pass guarantee.',
};

export default function Page() {
  return (
    <EngineeringCoursePage
      examType="PE Civil"
      examSlug="pe-civil"
      city="San-Antonio"
      state="Texas"
      stateAbbrev="TX"
      courses={getPECivilOptions('San-Antonio', 'Texas')}
    />
  );
}
