import type { Metadata } from 'next';
import { getFECivilOptions } from '@/data/courses';
import EngineeringCoursePage from '@/app/components/EngineeringCoursePage';

export const metadata: Metadata = {
  title: 'FE-CBT Civil Engineering Exam Prep - San Antonio, TX',
  description: 'TestMasters FE-CBT Civil Engineering exam prep courses in San Antonio, TX. Live online ($1,299), on-demand ($999), and custom corporate options with a pass guarantee.',
};

export default function Page() {
  return (
    <EngineeringCoursePage
      examType="FE-CBT Civil"
      examSlug="fe-civil"
      city="San-Antonio"
      state="Texas"
      stateAbbrev="TX"
      courses={getFECivilOptions('San-Antonio', 'Texas')}
    />
  );
}
