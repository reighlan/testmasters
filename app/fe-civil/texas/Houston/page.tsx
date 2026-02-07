import type { Metadata } from 'next';
import { getFECivilOptions } from '@/data/courses';
import EngineeringCoursePage from '@/app/components/EngineeringCoursePage';

export const metadata: Metadata = {
  title: 'FE-CBT Civil Engineering Exam Prep - Houston, TX',
  description: 'TestMasters FE-CBT Civil Engineering exam prep courses in Houston, TX. Live online ($1,299), on-demand ($999), and custom corporate options with a pass guarantee.',
};

export default function Page() {
  return (
    <EngineeringCoursePage
      examType="FE-CBT Civil"
      examSlug="fe-civil"
      city="Houston"
      state="Texas"
      stateAbbrev="TX"
      courses={getFECivilOptions('Houston', 'Texas')}
    />
  );
}
