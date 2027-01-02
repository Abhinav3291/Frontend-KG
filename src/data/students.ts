export interface StudentPlacement {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  image: string;
  reviewVideo?: string;
  testimonial?: string;
}

export interface GoogleReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  content: string;
  avatar?: string;
}

export const PLACED_STUDENTS: StudentPlacement[] = [
  {
    id: 'hanish-sharma',
    name: 'Hanish Sharma',
    role: 'Banking Associate',
    company: 'Yes Bank',
    location: 'Chandigarh',
    image: '/Assests/Placed%20students%20photos/Hanish%20Sharma%20-%20Yes%20Bank%2C%20Chandigarh.jpg',
    reviewVideo: '/Assests/Studnet%20reviews/Student%20review%20video%201.mp4',
    testimonial: 'KG Training & Placements transformed my career. The practical training in banking operations and interview preparation gave me the confidence to secure my role at Yes Bank.',
  },
  {
    id: 'param',
    name: 'Param',
    role: 'Financial Executive',
    company: 'Yes Bank',
    location: 'Chandigarh',
    image: '/Assests/Placed%20students%20photos/Param%20-%20Yes%20Bank%2C%20Chandigarh.jpg',
    reviewVideo: '/Assests/Studnet%20reviews/Student%20review%20video%202.mp4',
    testimonial: 'The expert guidance and structured curriculum at KG are unmatched. Highly recommended for anyone aspiring to enter the banking sector.',
  },
  {
    id: 'mohit',
    name: 'Mohit',
    role: 'Credit Officer',
    company: 'SK Finance',
    location: 'Mansa',
    image: '/Assests/Placed%20students%20photos/Mohit%20-%20SK%20Finance%2C%20Mansa.jpg',
    reviewVideo: '/Assests/Studnet%20reviews/Student%20review%20video%203.mp4',
    testimonial: 'Learning financial analysis and customer handling here was a game changer for my professional growth.',
  },
  {
    id: 'mandeep',
    name: 'Mandeep',
    role: 'Banking Operations Trainee',
    company: 'Axis Bank',
    location: 'Sangrur',
    image: '/Assests/Placed%20students%20photos/Mandeep%20-%20Axis%20Bank%2C%20Sangrur.jpg',
  },
  {
    id: 'vishal',
    name: 'Vishal',
    role: 'Relationship Manager',
    company: 'Yes Bank',
    location: 'Chandigarh',
    image: '/Assests/Placed%20students%20photos/Vishal%20-%20Yes%20Bank%2C%20Chandigarh.jpg',
  },
  {
    id: 'munish',
    name: 'Munish',
    role: 'Financial Advisor',
    company: 'Tata Capital',
    location: 'Chandigarh',
    image: '/Assests/Placed%20students%20photos/Munish%20-%20Tata%20Capital%2C%20Chandigarh.jpg',
  },
  {
    id: 'sampann',
    name: 'Sampann',
    role: 'Credit Executive',
    company: 'Cholamandalam',
    location: 'Bathinda',
    image: '/Assests/Placed%20students%20photos/Sampann%20-%20Cholamandalam%2C%20Bathinda.jpg',
  },
  {
    id: 'kushaldeep-duggal',
    name: 'Kushaldeep Duggal',
    role: 'Loan Officer',
    company: 'Cholamandalam',
    location: 'Bathinda',
    image: '/Assests/Placed%20students%20photos/Kushaldeep%20Duggal%20-%20Cholamandalam%2C%20Bathinda.jpg',
  },
  {
    id: 'aman-sbi-card',
    name: 'Aman',
    role: 'Sales Executive',
    company: 'SBI Card',
    location: 'Punjab',
    image: '/Assests/Placed%20students%20photos/Aman%20-%20SBI%20Card.jpg',
  },
  {
    id: 'amanjot-kaur',
    name: 'Amanjot Kaur',
    role: 'Relationship Executive',
    company: 'SBI Card',
    location: 'Punjab',
    image: '/Assests/Placed%20students%20photos/Amanjot%20Kaur%20-%20SBI%20Card.jpg',
  },
  {
    id: 'amanpreet-singh',
    name: 'Amanpreet Singh',
    role: 'Financial Executive',
    company: 'HDB Financial Services',
    location: 'Punjab',
    image: '/Assests/Placed%20students%20photos/Amanpreet%20Singh%20-%20HDB%20Financial%20Services.jpg',
  },
  {
    id: 'arshdeep-singh',
    name: 'Arshdeep Singh',
    role: 'Business Associate',
    company: 'PhonePe',
    location: 'Punjab',
    image: '/Assests/Placed%20students%20photos/Arshdeep%20Singh%20-%20PhonePe.jpg',
  },
  {
    id: 'davinder-singh',
    name: 'Davinder Singh',
    role: 'Banking Officer',
    company: 'HDFC Bank',
    location: 'Punjab',
    image: '/Assests/Placed%20students%20photos/Davinder%20Singh%20-%20HDFC%20Bank.jpg',
  },
  {
    id: 'kuljeet-singh',
    name: 'Kuljeet Singh',
    role: 'Banking Associate',
    company: 'IDFC FIRST Bank',
    location: 'Punjab',
    image: '/Assests/Placed%20students%20photos/Kuljeet%20Singh%20-%20IDFC%20FIRST%20Bank.jpg',
  },
  {
    id: 'labhpreet-singh',
    name: 'Labhpreet Singh',
    role: 'Insurance Advisor',
    company: 'SBI Life Insurance',
    location: 'Punjab',
    image: '/Assests/Placed%20students%20photos/Labhpreet%20Singh%20-%20SBI%20Life%20Insurance.jpg',
  },
  {
    id: 'parminder-kaur',
    name: 'Parminder Kaur',
    role: 'Banking Associate',
    company: 'SBI',
    location: 'Punjab',
    image: '/Assests/Placed%20students%20photos/Parminder%20Kaur%20-%20SBI.jpg',
  },
];

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-1',
    author: 'Hanish Sharma',
    rating: 5,
    date: '2 months ago',
    content: 'Best training institute in Punjab for banking and financial sector careers. The faculty is extremely supportive and placement assistance is genuine.',
    avatar: '/Assests/Placed%20students%20photos/Hanish%20Sharma%20-%20Yes%20Bank%2C%20Chandigarh.jpg',
  },
  {
    id: 'rev-2',
    author: 'Vishal Kumar',
    rating: 5,
    date: '3 months ago',
    content: 'Comprehensive curriculum and real-world banking exposure. Proud to be placed at Yes Bank through KG Training & Placements!',
    avatar: '/Assests/Placed%20students%20photos/Vishal%20-%20Yes%20Bank%2C%20Chandigarh.jpg',
  },
  {
    id: 'rev-3',
    author: 'Kushaldeep Duggal',
    rating: 5,
    date: '4 months ago',
    content: 'Professional environment and excellent placement record. They prepare you thoroughly for corporate interviews and aptitude tests.',
    avatar: '/Assests/Placed%20students%20photos/Kushaldeep%20Duggal%20-%20Cholamandalam%2C%20Bathinda.jpg',
  },
];
