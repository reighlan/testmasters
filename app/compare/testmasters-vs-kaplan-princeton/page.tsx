import type { Metadata } from 'next';
import { kaplanData, princetonReviewData } from '@/data/competitors';
import ComparisonPage from '@/app/components/ComparisonPage';

export const metadata: Metadata = {
  title: 'TestMasters vs. Kaplan & Princeton Review - 3-Way SAT Prep Comparison',
  description: 'Compare TestMasters against both Kaplan and Princeton Review SAT prep courses. Three-way comparison of pricing, guarantees, features, and value.',
};

export default function Page() {
  return (
    <ComparisonPage
      competitors={[kaplanData, princetonReviewData]}
      title="TestMasters vs. Kaplan & Princeton Review"
      subtitle="A three-way comparison of the major paid SAT prep providers. See how TestMasters stacks up against both Kaplan and Princeton Review on every key metric."
    />
  );
}
