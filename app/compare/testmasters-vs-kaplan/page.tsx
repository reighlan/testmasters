import type { Metadata } from 'next';
import { kaplanData } from '@/data/competitors';
import ComparisonPage from '@/app/components/ComparisonPage';

export const metadata: Metadata = {
  title: 'TestMasters vs. Kaplan SAT Prep - Detailed Comparison',
  description: 'Compare TestMasters and Kaplan SAT prep courses side-by-side: pricing, score guarantees, hours of instruction, features, and more. See which is right for you.',
};

export default function Page() {
  return (
    <ComparisonPage
      competitors={[kaplanData]}
      title="TestMasters vs. Kaplan"
      subtitle="A comprehensive, objective comparison of two major SAT prep providers. See how they stack up on pricing, score guarantees, instruction hours, and more."
    />
  );
}
