import type { Metadata } from 'next';
import { getPECivilOptions } from '@/data/courses';
import EngineeringCoursePage from '@/app/components/EngineeringCoursePage';

export const metadata: Metadata = {
  title: 'PE Civil Engineering Exam Prep - Miami, FL',
  description: 'TestMasters PE Civil Engineering exam prep courses in Miami, FL. Live online, on-demand, and custom corporate options with a pass guarantee.',
};

export default function Page() {
  return (
    <EngineeringCoursePage
      examType="PE Civil"
      examSlug="pe-civil"
      city="Miami"
      state="Florida"
      stateAbbrev="FL"
      courses={getPECivilOptions('Miami', 'Florida')}
    />
  );
}
