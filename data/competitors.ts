export interface Competitor {
  name: string;
  slug: string;
  description: string;
  courses: CompetitorCourse[];
  pros: string[];
  cons: string[];
  scoreGuarantee: string;
  hoursOfInstruction: string;
  practiceTests: string;
  pricing: string;
  format: string[];
  bestFor: string;
}

export interface CompetitorCourse {
  name: string;
  price: string;
  features: string[];
}

export interface ComparisonMetric {
  metric: string;
  testmasters: string;
  competitor: string;
  winner: 'testmasters' | 'competitor' | 'tie';
  note?: string;
}

// TestMasters data for comparisons
export const testmastersData: Competitor = {
  name: 'TestMasters',
  slug: 'testmasters',
  description: 'Founded in 1991, TestMasters Educational Services offers comprehensive test preparation courses with a focus on instructor expertise and thorough coverage. Their SAT courses feature specialized instructors who teach one subject area repeatedly.',
  courses: [
    {
      name: 'Live In-Person Classroom',
      price: '$899',
      features: ['30 hours live instruction', '1,200+ pages materials', '2 practice exams', 'Unlimited exam club & tutorials for 4 months'],
    },
    {
      name: 'Live Online Zoom',
      price: '$699',
      features: ['30 hours live Zoom instruction', 'Materials shipped FedEx', '2 practice exams', 'Free tutorials for 4 months'],
    },
    {
      name: 'On-Demand Streaming',
      price: '$699',
      features: ['30 hours HD video', '120-day access', 'Multi-device', 'Free tutorials for 4 months'],
    },
    {
      name: 'Private 1-on-1 Tutoring',
      price: 'From $99/hr',
      features: ['Personalized instruction', 'Flexible scheduling', 'In-office, at-home, or Zoom', 'Group discounts available'],
    },
  ],
  pros: [
    'Specialized instructors teach one subject area, building deep expertise',
    '200-point score increase guarantee (among the highest in the industry)',
    'Free unlimited exam club and group tutorials for 4 months',
    'Multiple format options at various price points',
    'Extensive 1,200+ pages of course materials',
    'Group discounts available for friends enrolling together',
    'In-person classroom option available in multiple Houston locations',
    'Over 30 years of experience (founded 1991)',
  ],
  cons: [
    'In-person courses primarily available in Texas and select markets',
    'No free tier or trial available',
    'Website design could be more modern',
    'Less brand recognition nationally compared to Kaplan or Princeton Review',
  ],
  scoreGuarantee: '+200 points',
  hoursOfInstruction: '100+ hours (24 hrs instruction + 6 hrs testing + 70+ hrs tutorials)',
  practiceTests: '2 full-length practice exams with computerized feedback',
  pricing: '$699–$899 (courses); from $99/hr (tutoring)',
  format: ['In-Person Classroom', 'Live Online Zoom', 'On-Demand Streaming', '1-on-1 Tutoring'],
  bestFor: 'Students who want comprehensive preparation with specialized instructors and extensive support',
};

export const kaplanData: Competitor = {
  name: 'Kaplan',
  slug: 'kaplan',
  description: 'Kaplan Test Prep is one of the oldest and most recognized names in test preparation. They offer a range of SAT prep options from self-paced online courses to premium tutoring, backed by extensive marketing and a large library of practice materials.',
  courses: [
    { name: 'On Demand (Self-Paced)', price: '$199', features: ['35 video lessons', '300+ practice questions', '2 practice tests', '6-month access'] },
    { name: 'Live Online', price: '$799+', features: ['18 hours live instruction', '15 hrs on-demand', '1,000+ practice questions', 'Up to 30 students per class'] },
    { name: 'Live Online Plus', price: '$1,099', features: ['18 hrs live + 3 hrs tutoring', 'Prep book included', 'All Live Online features'] },
    { name: 'Bootcamp', price: '$799', features: ['Intensive 2-3 week format', 'Live Zoom + on-demand', 'For last-minute prep'] },
    { name: 'Standard Tutoring', price: '$1,999–$4,599', features: ['10-40 hours 1-on-1', '$115–200/hr', 'Score analysis included'] },
  ],
  pros: [
    'Strong brand recognition and wide availability',
    'Multiple pricing tiers including affordable self-paced option ($199)',
    'Extensive question bank (1,000+ questions)',
    'Monthly payment plans available (0% APR)',
    'High ratings on Trustpilot (4.6 stars)',
  ],
  cons: [
    'Large class sizes (up to 30 students)',
    'Only 18 hours of live instruction in flagship course',
    'Classes may be cancelled if enrollment is low',
    'Limited access period (until next SAT date for Live Online)',
    'Score guarantee is only +10 points (significantly lower than competitors)',
    'No free extra help or tutorial sessions included',
  ],
  scoreGuarantee: '+10 points (money-back)',
  hoursOfInstruction: '18 hours (Live Online)',
  practiceTests: '2 full-length practice tests',
  pricing: '$199–$4,599',
  format: ['Self-Paced Online', 'Live Online', 'Bootcamp', '1-on-1 Tutoring'],
  bestFor: 'Students who want a recognized brand with flexible self-study options',
};

export const princetonReviewData: Competitor = {
  name: 'Princeton Review',
  slug: 'princeton-review',
  description: 'The Princeton Review is a well-known test prep company offering SAT courses with a focus on score guarantees. They provide both self-paced and instructor-led courses with a reasonable amount of practice content and 365-day access to materials.',
  courses: [
    { name: 'SAT Essentials', price: '$949', features: ['18 hours live instruction', '1,200+ practice questions', '140+ video lessons', '365-day access'] },
    { name: 'SAT 1400+', price: '$1,849', features: ['36+ hours live instruction', '24/7 tutoring access', 'For high scorers', '365-day access'] },
    { name: 'Summer Camp', price: '$1,499', features: ['2-week bootcamp format', 'Intensive preparation', 'For focused study'] },
    { name: 'Private Tutoring', price: '$278/hr', features: ['1-on-1 personalized', 'Flexible scheduling'] },
  ],
  pros: [
    'Strong score improvement guarantee (+150 points or 1400+ money-back)',
    '365-day access to all study materials',
    'Large library of practice questions (1,200+)',
    '140+ video lessons for supplemental study',
    'Well-established brand with decades of experience',
  ],
  cons: [
    'Higher price point than many competitors ($949–$1,849)',
    'Only 18 hours of live instruction in base course',
    'Private tutoring is expensive at $278/hour',
    'No free group tutorials or extra help sessions',
    'No in-person classroom option in all markets',
  ],
  scoreGuarantee: '+150 points (or 1400+ money-back)',
  hoursOfInstruction: '18–36+ hours',
  practiceTests: 'Multiple practice tests included',
  pricing: '$949–$1,849 (courses); $278/hr (tutoring)',
  format: ['Live Online', 'Self-Paced', 'Bootcamp', '1-on-1 Tutoring'],
  bestFor: 'Students who want strong score guarantees and long-term access to materials',
};

export const khanAcademyData: Competitor = {
  name: 'Khan Academy',
  slug: 'khan-academy',
  description: 'Khan Academy is the official free SAT prep partner of the College Board. They offer completely free, self-paced digital SAT preparation with personalized study plans, video lessons, and practice questions across all SAT topics.',
  courses: [
    { name: 'Official Digital SAT Prep', price: 'Free', features: ['Personalized study plans', 'Video lessons at 3 difficulty levels', 'Thousands of practice questions', 'College Board partnership'] },
  ],
  pros: [
    'Completely free — no cost barrier whatsoever',
    'Official College Board partnership ensures content alignment',
    'Personalized practice recommendations based on performance',
    'Integration with Bluebook practice tests for score analysis',
    'Available 24/7 with no enrollment deadlines',
    'Covers every SAT skill at Foundation, Medium, and Advanced levels',
  ],
  cons: [
    'No live instruction or real-time teacher interaction',
    'No score guarantee of any kind',
    'Self-discipline required — no structured schedule',
    'No physical course materials or books',
    'No tutoring or personalized help available',
    'No practice exams beyond College Board\'s free ones',
    'May not be sufficient as sole prep for students needing significant score improvement',
  ],
  scoreGuarantee: 'None',
  hoursOfInstruction: 'Self-paced (no structured hours)',
  practiceTests: 'College Board practice tests (via Bluebook integration)',
  pricing: 'Free',
  format: ['Self-Paced Online Only'],
  bestFor: 'Budget-conscious students or those supplementing other prep methods',
};

// Pre-built comparison metrics
export function getComparisonMetrics(competitor: Competitor): ComparisonMetric[] {
  return [
    {
      metric: 'Hours of Instruction',
      testmasters: '100+ hours total',
      competitor: competitor.hoursOfInstruction,
      winner: 'testmasters',
      note: 'TestMasters includes 24 hrs course + 6 hrs testing + 70+ hrs free tutorials & exam club',
    },
    {
      metric: 'Score Increase Guarantee',
      testmasters: '+200 points',
      competitor: competitor.scoreGuarantee,
      winner: 'testmasters',
    },
    {
      metric: 'Course Materials',
      testmasters: '1,200+ pages',
      competitor: competitor.name === 'Khan Academy' ? 'Digital only (free)' : 'Varies by package',
      winner: competitor.name === 'Khan Academy' ? 'tie' : 'testmasters',
    },
    {
      metric: 'Practice Exams',
      testmasters: '2 full-length with computerized feedback',
      competitor: competitor.practiceTests,
      winner: 'testmasters',
    },
    {
      metric: 'Free Extra Help',
      testmasters: 'Unlimited weekly tutorials & exam club for 4 months',
      competitor: competitor.name === 'Princeton Review' ? 'Limited' : 'No',
      winner: 'testmasters',
    },
    {
      metric: 'Group Discounts',
      testmasters: 'Up to $100 off per person',
      competitor: competitor.name === 'Kaplan' ? 'No' : competitor.name === 'Khan Academy' ? 'N/A (free)' : 'No',
      winner: competitor.name === 'Khan Academy' ? 'tie' : 'testmasters',
    },
    {
      metric: 'In-Person Option',
      testmasters: 'Yes (Houston area)',
      competitor: competitor.name === 'Khan Academy' ? 'No' : 'Limited availability',
      winner: 'testmasters',
    },
    {
      metric: 'Starting Price',
      testmasters: '$699',
      competitor: competitor.pricing,
      winner: competitor.name === 'Khan Academy' ? 'competitor' : competitor.pricing.startsWith('$199') ? 'competitor' : 'testmasters',
      note: competitor.name === 'Khan Academy' ? 'Khan Academy is free but lacks structured instruction and guarantees' : undefined,
    },
  ];
}
