import type { Metadata } from 'next';
import { princetonReviewData } from '@/data/competitors';
import ComparisonPage from '@/app/components/ComparisonPage';

export const metadata: Metadata = {
  title: 'TestMasters vs. Princeton Review SAT Prep - Detailed Comparison',
  description: 'Compare TestMasters and Princeton Review SAT prep courses: pricing, score guarantees, hours, features. Both offer strong guarantees — see who comes out ahead.',
};

export default function Page() {
  return (
    <ComparisonPage
      competitors={[princetonReviewData]}
      title="TestMasters vs. Princeton Review"
      subtitle="Two providers with strong score guarantees compared head-to-head. See which offers better value, more instruction, and superior support."
    />
  );
}
