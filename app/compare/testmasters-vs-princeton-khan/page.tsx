import type { Metadata } from 'next';
import { princetonReviewData, khanAcademyData } from '@/data/competitors';
import ComparisonPage from '@/app/components/ComparisonPage';

export const metadata: Metadata = {
  title: 'TestMasters vs. Princeton Review & Khan Academy - SAT Prep Comparison',
  description: 'How does TestMasters compare to Princeton Review and Khan Academy for SAT prep? Free, premium, and comprehensive options compared side by side.',
};

export default function Page() {
  return (
    <ComparisonPage
      competitors={[princetonReviewData, khanAcademyData]}
      title="TestMasters vs. Princeton Review & Khan Academy"
      subtitle="Three approaches to SAT prep: free (Khan Academy), mid-range (Princeton Review), and comprehensive (TestMasters). Find the right fit for your goals and budget."
    />
  );
}
