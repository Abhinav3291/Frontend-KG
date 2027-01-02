import { courses, type Course as ContentCourse } from '../lib/content';

export interface Course extends ContentCourse {
  id: string;
  title: string;
  description: string;
}

export const COURSES: Course[] = courses.map((c) => ({
  ...c,
  id: c.slug,
  title: c.name,
  description: c.summary,
}));
