export interface CourseOption {
  name: string;
  format: string;
  price: string;
  priceNote?: string;
  features: string[];
  guarantee: string;
  bonuses?: string[];
  cta: string;
  ctaHref: string;
}

export interface CourseSchedule {
  id: string;
  dates: string;
  schedule: string;
  price: string;
}

export interface LocationArea {
  name: string;
  code: string;
  description: string;
}

// SAT Houston Course Options
export const satHoustonOptions: CourseOption[] = [
  {
    name: 'Digital SAT & PSAT Live In-Person Classroom',
    format: '10 classes of 3 hours each in a traditional live in-person classroom format',
    price: '$899',
    priceNote: 'per student, all books included',
    features: [
      '200-Point Score Increase Guarantee',
      'Over 1,200 pages of course materials',
      'Two Digital SAT practice exams with computerized feedback',
      'Current Digital SAT format alignment',
      'Complete Math and Reading/Writing coverage',
      'Flexible makeup classes',
    ],
    guarantee: '200-Point Score Increase Guarantee',
    bonuses: [
      'FREE Unlimited Weekly Exam Club Sessions for Four Months',
      'FREE Unlimited Weekly Group Tutorials for Four Months',
    ],
    cta: 'View Locations & Schedules',
    ctaHref: '/sat/texas/Houston/locations',
  },
  {
    name: 'Digital SAT & PSAT Live Online Zoom Classroom',
    format: '10 classes of 3 hours each via live Zoom instruction',
    price: '$699',
    priceNote: 'per student, FedEx shipping included',
    features: [
      '200-Point Score Increase Guarantee',
      'Same materials shipped via FedEx',
      'Live instructor interaction',
      'Proctored practice exams',
      'Complete Math and Reading/Writing coverage',
      'Flexible makeup classes',
    ],
    guarantee: '200-Point Score Increase Guarantee',
    bonuses: ['FREE Group Tutorials for Four Months'],
    cta: 'View Schedules',
    ctaHref: '/sat/texas/Houston/live-online',
  },
  {
    name: 'Digital SAT & PSAT On-Demand Video Streaming',
    format: '10 classes of 3 hours each in HD streaming (Netflix-style)',
    price: '$699',
    priceNote: 'per student, FedEx shipping included',
    features: [
      '200-Point Score Increase Guarantee',
      '120-day unlimited access',
      'Multi-device compatible',
      'Over 1,200 pages of course materials',
      'Watch classes multiple times',
      'Pause and rewatch at any time',
    ],
    guarantee: '200-Point Score Increase Guarantee',
    bonuses: ['4 months free tutorials for extra help'],
    cta: 'Enroll Now',
    ctaHref: '/sat/on-demand-online-course',
  },
  {
    name: 'Digital SAT & PSAT Private 1-on-1 Tutoring',
    format: '10 classes of 3 hours each with personalized instruction',
    price: 'From $99/hr',
    priceNote: 'Full course and hourly options available',
    features: [
      '200-Point Score Increase Guarantee',
      'Personalized attention',
      'Flexible scheduling (7 days/week, 10am-9pm)',
      'At TestMasters office, your home, or via Zoom',
      'Small group discounts (2-on-1 to 5-on-1)',
    ],
    guarantee: '200-Point Score Increase Guarantee',
    cta: 'Get Started',
    ctaHref: '/sat/texas/Houston',
  },
];

// SAT Houston Locations
export const satHoustonLocations: LocationArea[] = [
  { name: 'Bellaire/Galleria', code: 'BL', description: 'Close to Hwy 59 and 610 Loop' },
  { name: 'CyFair/Fairfield', code: 'JV', description: 'Close to Hwy 290 and Hwy 99' },
  { name: 'Katy/Fulshear', code: 'KT', description: 'Close to I-10 and Hwy 99' },
  { name: 'Klein/Tomball', code: 'KL', description: 'Close to Hwy 249 and Hwy 99' },
  { name: 'Memorial/Spring Branch', code: 'ME', description: 'Close to I-10 and Beltway 8' },
  { name: 'Southwest Houston/Sugar Land', code: 'SW', description: 'Close to Hwy 59 and Beltway 8' },
];

// SAT Live Online Zoom Schedules (Houston)
export const satLiveOnlineSchedules: CourseSchedule[] = [
  { id: 'SAT-2601015-WWW', dates: '1/3/2026 – 3/7/2026', schedule: 'Saturdays, 2–5 p.m.', price: '$699' },
  { id: 'SAT-2601016-WWW', dates: '1/31/2026 – 3/1/2026', schedule: 'Saturdays & Sundays, 2–5 p.m.', price: '$699' },
  { id: 'SAT-2601017-WWW', dates: '2/13/2026 – 3/6/2026', schedule: 'Fri 6–9 p.m., Sat & Sun 2–5 p.m.', price: '$699' },
  { id: 'SAT-2603009-WWW', dates: '3/9/2026 – 3/14/2026', schedule: 'Spring Break Intensive', price: '$699' },
  { id: 'SAT-2603010-WWW', dates: '3/16/2026 – 3/21/2026', schedule: 'Spring Break Intensive', price: '$699' },
];

// Group Discount Tiers
export const groupDiscounts = [
  { size: '3-4 students', discount: '$50 per person' },
  { size: '5-9 students', discount: '$75 per person' },
  { size: '10+ students', discount: '$100 per person' },
];

// PE Civil course options (generic - same across locations)
export function getPECivilOptions(city: string, state: string): CourseOption[] {
  return [
    {
      name: 'PE Civil Engineering Live Online Course',
      format: 'Interactive live instruction via enterprise web conferencing',
      price: 'Contact for pricing',
      features: [
        'Exhaustive preparation for the PE Civil Engineering Exam',
        'Interactive instructor engagement',
        'Extra online videos for less common testing topics (FREE)',
        'Course materials shipped before course start',
        'Pass guarantee included',
        'Early registration discounts available',
      ],
      guarantee: 'Guarantee of Passing',
      cta: 'Learn More',
      ctaHref: `https://www.testmasters.com/pe-civil/${state.toLowerCase()}/${city}/`,
    },
    {
      name: 'PE Civil Engineering On-Demand Online Course',
      format: 'Self-paced high-definition video streaming',
      price: 'Contact for pricing',
      features: [
        'Exhaustive preparation in on-demand format',
        'Unlimited access for 120 days',
        'Multi-device compatible (desktop, laptop, tablet, phone)',
        'Same-day material shipping (orders by 5 PM CST)',
        'Pass guarantee included',
      ],
      guarantee: 'Guarantee of Passing',
      cta: 'Learn More',
      ctaHref: `https://www.testmasters.com/pe-civil/${state.toLowerCase()}/${city}/`,
    },
    {
      name: 'PE Civil Engineering Custom Course',
      format: 'Classic live classroom format for companies',
      price: 'Custom pricing',
      priceNote: 'Minimum 25 engineers required',
      features: [
        'Onsite delivery at your company',
        'Custom scheduling and location',
        'Pass guarantee included',
        'Flexible arrangement for corporate teams',
      ],
      guarantee: 'Guarantee of Passing',
      cta: 'Contact Us',
      ctaHref: `https://www.testmasters.com/pe-civil/${state.toLowerCase()}/${city}/`,
    },
  ];
}

// FE Civil course options
export function getFECivilOptions(city: string, state: string): CourseOption[] {
  return [
    {
      name: 'FE-CBT Civil Engineering Live Online Course',
      format: 'Interactive live instruction from home',
      price: '$1,299',
      features: [
        'Intensive program with comprehensive instruction',
        'Highly experienced, dynamic instructors',
        'Unique strategies not taught anywhere else',
        'TestMasters notes included (no reference books needed)',
        'Supplemental pre-recorded videos if needed',
        'Pass guarantee included',
      ],
      guarantee: 'Guarantee of Passing',
      cta: 'Learn More',
      ctaHref: `https://www.testmasters.com/fe-civil/${state.toLowerCase()}/${city}/`,
    },
    {
      name: 'FE-CBT Civil Engineering On-Demand Online Course',
      format: '100% online, self-paced',
      price: '$999',
      priceNote: 'per person',
      features: [
        'High-definition video streaming',
        'Unlimited access to class videos for 120 days',
        'Extension options available',
        'Free expedited shipping of course manual',
        'Pass guarantee included',
      ],
      guarantee: 'Guarantee of Passing',
      cta: 'Learn More',
      ctaHref: `https://www.testmasters.com/fe-civil/${state.toLowerCase()}/${city}/`,
    },
    {
      name: 'FE-CBT Civil Engineering Custom Course',
      format: 'Customizable classroom schedule and location',
      price: 'Custom pricing',
      priceNote: 'Minimum 25 students required',
      features: [
        'Flexible scheduling and location',
        'Tailored to your group needs',
        'Contact 713-529-9752 for details',
      ],
      guarantee: 'Guarantee of Passing',
      cta: 'Contact Us',
      ctaHref: `https://www.testmasters.com/fe-civil/${state.toLowerCase()}/${city}/`,
    },
  ];
}

// Location service areas
export const serviceAreas: Record<string, string[]> = {
  'Houston': [
    'Bellaire', 'West University', 'Brazosport', 'Clear Lake', 'Conroe',
    'Friendswood', 'Katy', 'Kingwood', 'Klein', 'Memorial', 'Jersey Village',
    'CyFair', 'North Shore', 'Pearland', 'Spring Branch', 'Sugar Land', 'The Woodlands',
  ],
  'San-Antonio': [
    'Selma', 'Universal City', 'New Braunfels', 'Seguin', 'Boerne',
    'Bandera', 'Lytle', 'Poteet', 'Floresville',
  ],
  'Dallas-Ft.Worth': [
    'Plano', 'Richardson', 'Garland', 'Arlington', 'Fort Worth', 'Frisco',
  ],
  'Miami': [
    'Gladeview', 'West Little River', 'Miami Beach', 'Hialeah', 'Opa-locka',
    'Coral Gables', 'Bal Harbor', 'Surfside', 'South Beach', 'Coconut Grove',
    'Miami Shores', 'Miami Springs', 'Westchester', 'University Park',
  ],
};
