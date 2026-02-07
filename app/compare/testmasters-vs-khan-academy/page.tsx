import type { Metadata } from 'next';
import { khanAcademyData } from '@/data/competitors';
import ComparisonPage from '@/app/components/ComparisonPage';

export const metadata: Metadata = {
  title: 'TestMasters vs. Khan Academy SAT Prep - Free vs. Premium',
  description: 'Compare TestMasters premium SAT prep with Khan Academy free SAT prep. When is free enough, and when do you need structured, guaranteed preparation?',
};

export default function Page() {
  return (
    <ComparisonPage
      competitors={[khanAcademyData]}
      title="TestMasters vs. Khan Academy"
      subtitle="Free vs. premium SAT prep: Khan Academy offers an excellent free resource as the official College Board partner. Here's when you might need more — and what TestMasters adds."
    />
  );
}
