import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  GraduationCap,
  Landmark,
  Megaphone,
  TrendingUp,
} from 'lucide-react';
import { courses } from '../lib/content';

const courseIcons: Record<string, typeof Landmark> = {
  banking: Landmark,
  'digital-marketing': Megaphone,
  'finance-accounting': Calculator,
  'stock-market': TrendingUp,
};

export default function CoursesGrid() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleEnquire = () => {
    if (location.pathname === '/') {
      const el = document.getElementById('registration-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/contact');
  };

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
      {courses.map((course) => {
        const Icon = courseIcons[course.slug] || Landmark;
        return (
          <article
            key={course.slug}
            className="flex h-full flex-col overflow-hidden rounded-[20px] border border-brand/15 bg-white shadow-sm transition-shadow hover:shadow-lg"
          >
            {/* Clean pale-blue icon panel */}
            <div className="flex h-36 items-center justify-center border-b border-brand/10 bg-soft px-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-brand shadow-sm">
                <Icon className="h-8 w-8" />
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  {course.duration && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-soft px-3 py-1 text-brand">
                      <Clock className="h-3.5 w-3.5" />
                      {course.duration}
                    </span>
                  )}
                  {course.eligibility && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-ink">
                      <GraduationCap className="h-3.5 w-3.5 text-brand" />
                      {course.eligibility}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-xl font-extrabold text-brand">
                  {course.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {course.summary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5 text-sm text-slate-700">
                  {course.topics.slice(0, 4).map((skill) => (
                    <li key={skill} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to={`/courses/${course.slug}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 sm:flex-none"
                >
                  View details
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={handleEnquire}
                  className="inline-flex flex-1 items-center justify-center rounded-full border border-brand/30 bg-white px-5 py-2.5 text-sm font-bold text-brand transition-colors hover:bg-soft sm:flex-none"
                >
                  Enquire
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
