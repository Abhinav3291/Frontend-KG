export interface EventItem {
  id: string;
  title: string;
  description: string;
  place: string;
  date?: string;
  type: 'college-visit' | 'event';
  photos: string[];
}

export const EVENTS: EventItem[] = [
  {
    id: 'bfgi-deon-session',
    title: 'Baba Farid Group of Institutions — Career Session & Certificate Ceremony',
    description: 'Interactive career readiness session and certificate distribution ceremony with students.',
    place: 'Deon, Bathinda',
    type: 'college-visit',
    photos: [
      '/Assests/Baba%20Farid%20Group%20of%20Institutions%20Deon/Session%20Photo%201.jpg',
      '/Assests/Baba%20Farid%20Group%20of%20Institutions%20Deon/Certificate%20Ceremony%20Photo%201.jpg',
      '/Assests/Baba%20Farid%20Group%20of%20Institutions%20Deon/Certificate%20Ceremony%20Photo%202.jpg',
    ],
  },
  {
    id: 'rimt-university',
    title: 'RIMT University — Campus Workshop',
    description: 'Practical banking and corporate career workshop for graduating students.',
    place: 'Mandi Gobindgarh',
    type: 'college-visit',
    photos: [
      '/Assests/RIMT%20University%20Mandi%20Gobindgarh/Photo%201.jpg',
      '/Assests/RIMT%20University%20Mandi%20Gobindgarh/Photo%202.jpg',
      '/Assests/RIMT%20University%20Mandi%20Gobindgarh/Photo%203.jpg',
    ],
  },
  {
    id: 'mimit-malout',
    title: 'MIMIT Malout — Industry Readiness Seminar',
    description: 'Seminar on financial sector careers, interview skills, and practical skill building.',
    place: 'Malout',
    type: 'college-visit',
    photos: [
      '/Assests/MIMIT%20Malout/Photo%201.jpg',
      '/Assests/MIMIT%20Malout/Photo%202.jpg',
      '/Assests/MIMIT%20Malout/Photo%203.jpg',
    ],
  },
  {
    id: 'ggs-college-giddarbaha',
    title: 'GGS College — Student Interaction',
    description: 'Career guidance and campus placement awareness session.',
    place: 'Giddarbaha',
    type: 'college-visit',
    photos: [
      '/Assests/GGS%20College%20Giddarbaha/Photo%201.jpg',
      '/Assests/GGS%20College%20Giddarbaha/Photo%202.jpg',
      '/Assests/GGS%20College%20Giddarbaha/Photo%203.jpg',
    ],
  },
  {
    id: 'jln-govt-college',
    title: 'JLN Govt College — Career Session',
    description: 'Guiding students on campus-to-corporate transitions and banking interviews.',
    place: 'Mandi Gobindgarh',
    type: 'college-visit',
    photos: [
      '/Assests/JLN%20Govt%20College%20Mandi%20Gobindgarh/Photo%201.jpg',
      '/Assests/JLN%20Govt%20College%20Mandi%20Gobindgarh/Photo%202.jpg',
      '/Assests/JLN%20Govt%20College%20Mandi%20Gobindgarh/Photo%203.jpg',
    ],
  },
  {
    id: 'govt-college-amargarh',
    title: 'Govt College Amargarh — Campus Session',
    description: 'Interactive career awareness and skill training session.',
    place: 'Amargarh',
    type: 'college-visit',
    photos: [
      '/Assests/Govt%20College%20Amargarh/Photo%201.jpg',
      '/Assests/Govt%20College%20Amargarh/Photo%202.jpg',
      '/Assests/Govt%20College%20Amargarh/Photo%203.jpg',
    ],
  },
  {
    id: 'govt-kirti-college',
    title: 'Govt Kirti College — Campus Session',
    description: 'Student mentorship and banking career orientation.',
    place: 'Nial Patran',
    type: 'college-visit',
    photos: [
      '/Assests/Govt%20Kirti%20College%20Nial%20Patran/Photo%201.jpg',
      '/Assests/Govt%20Kirti%20College%20Nial%20Patran/Photo%202.jpg',
      '/Assests/Govt%20Kirti%20College%20Nial%20Patran/Photo%203.jpg',
    ],
  },
  {
    id: 'swadeshi-mela-barnala',
    title: 'Swadeshi Mela Barnala',
    description: 'Connecting with students and families to share career and skill development opportunities.',
    place: 'Barnala',
    type: 'event',
    photos: [
      '/Assests/Swadeshi%20Mela%20Barnala/Photo%201.jpg',
      '/Assests/Swadeshi%20Mela%20Barnala/Photo%202.jpg',
      '/Assests/Swadeshi%20Mela%20Barnala/Photo%203.jpg',
    ],
  },
  {
    id: 'swarnim-bharatvarsh-honour',
    title: 'Honoured by Swarnim Bharatvarsh Foundation',
    description: 'Recognition for contribution to youth skill training and career empowerment.',
    place: 'Punjab',
    type: 'event',
    photos: [
      '/Assests/Other%20events/Honoured%20by%20Swarnim%20Bharatvarsh%20Foundation.jpg',
    ],
  },
  {
    id: 'summer-internship-2026',
    title: 'Summer Internship 2026',
    description: 'Hands-on internship program for 250+ interns across banking, finance, and corporate operations.',
    place: 'Bathinda & Online',
    type: 'event',
    photos: [
      '/Assests/Other%20events/KG%20office%20Bathinda.jpg',
    ],
  },
];
