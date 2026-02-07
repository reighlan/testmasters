import type { Metadata } from 'next';
import { kaplanData, princetonReviewData, khanAcademyData } from '@/data/competitors';
import ComparisonPage from '@/app/components/ComparisonPage';

export const metadata: Metadata = {
  title: 'TestMasters vs. All Competitors - Complete SAT Prep Comparison',
  description: 'The definitive SAT prep comparison: TestMasters vs. Kaplan vs. Princeton Review vs. Khan Academy. Every feature, price, and guarantee compared in one place.',
};

export default function Page() {
  return (
    <ComparisonPage
      competitors={[kaplanData, princetonReviewData, khanAcademyData]}
      title="TestMasters vs. All Competitors"
      subtitle="The definitive SAT prep comparison guide. TestMasters, Kaplan, Princeton Review, and Khan Academy — every feature, price, and guarantee analyzed in one comprehensive report."
    />
  );
}
