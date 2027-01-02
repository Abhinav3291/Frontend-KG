import { PLACED_STUDENT_PHOTOS } from '../lib/assets';

export interface StudentPlacement {
  id: string;
  name: string;
  company: string;
  location: string;
  image: string;
  fileName: string;
}

export interface GoogleReview {
  id: string;
  author: string;
  rating?: number;
  date: string;
  content: string;
}

export const PLACED_STUDENTS: StudentPlacement[] = PLACED_STUDENT_PHOTOS.map(
  (item, index) => ({
    id: `${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${index}`,
    name: item.name,
    company: item.company,
    location: item.city,
    image: item.src,
    fileName: item.fileName,
  })
);

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-1',
    author: 'Hanish Sharma',
    rating: 5,
    date: '2 months ago',
    content:
      'Best training institute in Punjab for banking and financial sector careers. The faculty is extremely supportive and placement assistance is genuine.',
  },
  {
    id: 'rev-2',
    author: 'Vishal Kumar',
    rating: 5,
    date: '3 months ago',
    content:
      'Comprehensive curriculum and real-world banking exposure. Proud to be placed at Yes Bank through KG Training & Placements!',
  },
  {
    id: 'rev-3',
    author: 'Kushaldeep Duggal',
    rating: 5,
    date: '4 months ago',
    content:
      'Professional environment and excellent placement record. They prepare you thoroughly for corporate interviews and aptitude tests.',
  },
];
