import type { Metadata } from 'next';
import { getPECivilOptions } from '@/data/courses';
import EngineeringCoursePage from '@/app/components/EngineeringCoursePage';

export const metadata: Metadata = {
  title: 'PE Civil Engineering Exam Prep - Dallas-Ft.Worth, TX',
  description: 'TestMasters PE Civil Engineering exam prep courses in Dallas-Ft.Worth, TX. Live online, on-demand, and custom corporate options with a pass guarantee.',
};

export default function Page() {
  return (
    <EngineeringCoursePage
      examType="PE Civil"
      examSlug="pe-civil"
      city="Dallas-Ft.Worth"
      state="Texas"
      stateAbbrev="TX"
      courses={getPECivilOptions('Dallas-Ft.Worth', 'Texas')}
    />
  );
}
