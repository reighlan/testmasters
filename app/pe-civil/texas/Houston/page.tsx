import type { Metadata } from 'next';
import { getPECivilOptions } from '@/data/courses';
import EngineeringCoursePage from '@/app/components/EngineeringCoursePage';

export const metadata: Metadata = {
  title: 'PE Civil Engineering Exam Prep - Houston, TX',
  description: 'TestMasters PE Civil Engineering exam prep courses in Houston, TX. Live online, on-demand, and custom corporate options with a pass guarantee.',
};

export default function Page() {
  return (
    <EngineeringCoursePage
      examType="PE Civil"
      examSlug="pe-civil"
      city="Houston"
      state="Texas"
      stateAbbrev="TX"
      courses={getPECivilOptions('Houston', 'Texas')}
    />
  );
}
