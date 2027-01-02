import { TEAM_PHOTOS } from './assets';

export const contact = {
  companyName: 'KG Training & Placements',
  phone: '+91 84278 18375',
  whatsapp: 'https://wa.me/918427818375',
  email: 'kgtrainingandplacement@gmail.com',
  address: 'S.C.B. Z-209875, First Floor, Opposite Street No. 13, Main Ajit Road, Bathinda, Punjab 151001',
  instagram: 'https://www.instagram.com/kg_trainingandplacements',
  facebook: 'https://www.facebook.com/share/179LfVvnon/',
  linkedin: 'https://www.linkedin.com/company/kg-training-and-placements/',
} as const;

export interface Course {
  slug: string;
  name: string;
  summary: string;
  eligibility: string;
  mode: string;
  image: string;
  duration?: string;
  nextBatch?: string;
  fee?: string;
  topics: string[];
  faculty?: { name: string; role: string; photo?: string }[];
}

export const courses: Course[] = [
  {
    slug: 'banking',
    name: 'Banking and Financial Literacy',
    duration: '45 days',
    mode: 'Live & Online',
    eligibility: '12th pass and above',
    image: '/Assests/Baba%20Farid%20Group%20of%20Institutions%20Deon/Session%20Photo%201.jpg',
    summary: 'Banking operations, loans, KYC, customer handling and stock market basics, with interview preparation.',
    topics: [
      'Accounts, deposits, KYC and branch working',
      'Home, personal, business and gold loans, CIBIL',
      'Insurance, mutual funds and IPOs',
      'Stock market basics and stock analysis',
      'Sales, customer handling and communication',
      'Resume, mock interviews and guest lectures',
    ],
  },
  {
    slug: 'digital-marketing',
    name: 'Digital Marketing + AI and E-Commerce',
    duration: '3 months',
    mode: 'Live & Online',
    eligibility: '12th pass and above',
    image: '/Assests/RIMT%20University%20Mandi%20Gobindgarh/Photo%201.jpg',
    summary: 'Run ads, rank on Google, create content with AI and sell on online marketplaces.',
    topics: [
      'Google, Meta, LinkedIn and X ads',
      'Google Analytics and tracking',
      'SEO, local SEO and AI search',
      'Content with AI, Canva and mobile editing',
      'AI chatbots for web, WhatsApp and Instagram',
      'Amazon, Flipkart, Meesho and Myntra selling',
      'Real projects and a portfolio',
    ],
  },
  {
    slug: 'finance-accounting',
    name: 'Finance and Accounting Professional',
    duration: '12 weeks',
    mode: 'Live & Online',
    eligibility: 'B.Com and BBA graduates',
    image: '/Assests/MIMIT%20Malout/Photo%201.jpg',
    summary: 'Practical training for finance operations and audit roles, using a sample company.',
    topics: [
      'Accounting, Tally Prime, GST and TDS',
      'Advanced Excel, Power BI and basic SQL',
      'Reconciliations and month-end close',
      'US and UK accounting, QuickBooks and Xero',
      'Audit basics and internal controls',
      'Weekly tests, portfolio and scored mock interview',
    ],
  },
  {
    slug: 'stock-market',
    name: 'Stock Market and Trading',
    mode: 'Live & Online',
    eligibility: '12th pass and above',
    image: '/images/hero/stock.jpg',
    summary: 'Read charts, understand companies, manage risk and build a disciplined investing habit.',
    topics: [
      'How the stock market works',
      'Fundamental analysis',
      'Technical analysis',
      'Risk management',
      'Long-term investing habit',
    ],
  },
];

export interface PartnerLogo {
  name: string;
  src: string;
}

export const confirmedPartners: PartnerLogo[] = [
  { name: 'Yes Bank', src: '/Assests/Company%20logos/Yes%20Bank.png' },
  { name: 'HDFC Bank', src: '/Assests/Company%20logos/HDFC%20Bank.png' },
  { name: 'Axis Bank', src: '/Assests/Company%20logos/Axis%20Bank.png' },
  { name: 'IDFC FIRST Bank', src: '/Assests/Company%20logos/IDFC%20FIRST%20Bank.png' },
  { name: 'SBI', src: '/Assests/Company%20logos/SBI.png' },
  { name: 'SBI Card', src: '/Assests/Company%20logos/SBI%20Card.png' },
  { name: 'SBI Life Insurance', src: '/Assests/Company%20logos/SBI%20Life%20Insurance.png' },
  { name: 'Cholamandalam', src: '/Assests/Company%20logos/Cholamandalam.png' },
  { name: 'HDB Financial Services', src: '/Assests/Company%20logos/HDB%20Financial%20Services.png' },
  { name: 'Tata Capital', src: '/Assests/Company%20logos/Tata%20Capital.png' },
  { name: 'SK Finance', src: '/Assests/Company%20logos/SK%20Finance.png' },
  { name: 'PhonePe', src: '/Assests/Company%20logos/PhonePe.png' },
  { name: 'Mahindra', src: '/Assests/Company%20logos/Mahindra.png' },
  { name: 'Refinserv', src: '/Assests/Company%20logos/Refinserv.png' },
];

export const stats = [
  { value: '200+', label: 'Students Trained' },
  { value: '250+', label: 'Interns (Summer 2026)' },
  { value: '30+', label: 'Colleges Visited' },
] as const;

export const whyChooseKg = [
  {
    title: 'Working Professionals',
    description: 'Learn directly from mentors who work in banking, finance, and corporate teams.',
  },
  {
    title: 'Practical First',
    description: 'Hands-on tools, real case studies, and sample company workflows instead of dry theory.',
  },
  {
    title: 'Free Placement Support',
    description: 'Resume building, scored mock interviews, and direct referrals to hiring partners.',
  },
  {
    title: 'Learn From Home',
    description: 'All courses are live and online so you can attend from anywhere with full interaction.',
  },
] as const;

export const howItWorksSteps = [
  {
    step: '01',
    title: 'Free Demo',
    description: 'Join a live demo class to experience our teaching style and ask questions.',
  },
  {
    step: '02',
    title: 'Skill Training',
    description: 'Master industry tools, practical workflows, and domain fundamentals.',
  },
  {
    step: '03',
    title: 'Interview Preparation',
    description: 'Build your portfolio, sharpen communication, and practice with mock interviews.',
  },
  {
    step: '04',
    title: 'Placement Support',
    description: 'Connect with our hiring network across leading banks, NBFCs, and corporates.',
  },
] as const;

export interface TeamMember {
  name: string;
  role: string;
  photo: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: 'Sakshi Garg',
    role: 'Founder and CEO',
    photo:
      TEAM_PHOTOS.find((p) => p.fileName.startsWith('Sakshi Garg'))?.src ??
      '/Assests/Team%20photos/Sakshi%20Garg%20-%20Founder%20and%20CEO.jpg',
  },
  {
    name: 'Sukhpreet Singh',
    role: 'Co-Founder and COO',
    photo:
      TEAM_PHOTOS.find((p) => p.fileName.startsWith('Sukhpreet Singh'))?.src ??
      '/Assests/Team%20photos/Sukhpreet%20Singh%20-%20Co-Founder%20and%20COO.jpg',
  },
  {
    name: 'Gaurav Garg',
    role: 'Co-Founder, Training and Placement Head',
    photo:
      TEAM_PHOTOS.find((p) => p.fileName.startsWith('Gaurav Garg'))?.src ??
      '/Assests/Team%20photos/Gaurav%20Garg%20-%20Co-Founder,%20Training%20and%20Placement%20Head.jpg',
  },
];

export const registrations = [
  {
    title: 'Startup India (DPIIT) Recognised',
    description: 'Recognised under the Government of India Startup India initiative.',
  },
  {
    title: 'ISO 9001:2015 Certified',
    description: 'Quality management system certified for training and placement services.',
  },
  {
    title: 'MSME Registered',
    description: 'Registered Micro, Small and Medium Enterprise.',
  },
] as const;

export const downloads = [
  {
    label: 'Brochure',
    path: '/Assests/Other/KG%20Training%20%26%20Placements%20Brochure.pdf',
  },
  {
    label: 'Pamphlet',
    path: '/docs/Pamphlet.pdf',
  },
  {
    label: 'Prospectus',
    path: '/docs/Prospectus.pdf',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: 'Are the classes live or recorded?',
    answer: 'All courses at KG Training & Placements are live and online, with interactive Q&A and practical exercises.',
  },
  {
    question: 'Who can join the Banking or Digital Marketing courses?',
    answer: 'Anyone who is 12th pass and above can enroll in Banking and Financial Literacy, Digital Marketing + AI and E-Commerce, or Stock Market and Trading. Finance and Accounting Professional is designed for B.Com and BBA graduates.',
  },
  {
    question: 'Do you provide placement support?',
    answer: 'Yes. Every student receives free placement support including resume preparation, mock interviews, and interview opportunities with our hiring network.',
  },
  {
    question: 'How do I know the course fees and next batch date?',
    answer: 'Fees and upcoming batch dates are shared on inquiry. Message us on WhatsApp or submit the Free Demo Class form and our team will share the schedule.',
  },
  {
    question: 'Will I get a certificate after completing a course?',
    answer: 'Yes, students receive a verifiable KG Training & Placements certificate upon completing the course.',
  },
];
