import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { PLACED_STUDENTS } from '../data/students';
import { FilterChips } from './FilterChips';

export default function SuccessStoriesSection({
  limitOnHome = false,
  fadeColorClass = 'from-white',
}: {
  limitOnHome?: boolean;
  fadeColorClass?: string;
}) {
  const [selectedCompany, setSelectedCompany] = useState<string>('All');
  const location = useLocation();
  const navigate = useNavigate();

  const companies = useMemo(() => {
    const unique = Array.from(new Set(PLACED_STUDENTS.map((s) => s.company)));
    return ['All', ...unique];
  }, []);

  const featured = PLACED_STUDENTS[0];
  const filteredStudents = useMemo(() => {
    return selectedCompany === 'All'
      ? PLACED_STUDENTS
      : PLACED_STUDENTS.filter((s) => s.company === selectedCompany);
  }, [selectedCompany]);

  const visibleStudents = limitOnHome
    ? filteredStudents.slice(0, 12)
    : filteredStudents;

  const totalPlaced = PLACED_STUDENTS.length;
  const remainingDesktop = Math.max(0, totalPlaced - Math.min(12, filteredStudents.length));
  const remainingMobile = Math.max(0, totalPlaced - Math.min(4, filteredStudents.length));

  const handleStartJourney = () => {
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
    <div className="space-y-5">
      {/* Large Featured Placement */}
      {featured && (
        <div className="flex flex-col items-center gap-5 rounded-[20px] border border-brand/15 bg-white p-5 shadow-sm sm:flex-row sm:p-6">
          <img
            src={featured.image}
            alt={featured.name}
            loading="lazy"
            className="h-20 w-20 flex-shrink-0 rounded-full border-2 border-brand/20 object-cover object-top md:h-24 md:w-24"
          />
          <div className="flex-1 text-center sm:text-left">
            <span className="inline-block rounded-full bg-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand">
              Featured Placement
            </span>
            <h3 className="mt-2 text-xl font-extrabold text-ink sm:text-2xl">
              {featured.name}
            </h3>
            <p className="mt-0.5 text-sm font-bold text-brand">{featured.company}</p>
            <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-600">
              <MapPin className="h-3.5 w-3.5 text-brand" />
              {featured.location}
            </p>
          </div>
          <button
            type="button"
            onClick={handleStartJourney}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 sm:w-auto"
          >
            Start your journey
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Single-row horizontal scrollable company filter */}
      <FilterChips
        items={companies}
        selected={selectedCompany}
        onSelect={setSelectedCompany}
        fadeColorClass={fadeColorClass}
      />

      {/* Placed Students Grid (3 columns desktop, 1 column mobile) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleStudents.map((student, idx) => (
          <div
            key={student.id}
            className={`${
              limitOnHome && idx >= 4 ? 'hidden sm:flex' : 'flex'
            } h-full items-center gap-4 rounded-[20px] border border-brand/15 bg-white p-5 shadow-sm`}
          >
            <img
              src={student.image}
              alt={student.name}
              loading="lazy"
              className="h-20 w-20 flex-shrink-0 rounded-full border-2 border-brand/15 object-cover object-top md:h-24 md:w-24"
            />
            <div className="min-w-0 flex-1">
              <h4 className="text-base font-extrabold leading-snug text-ink">
                {student.name}
              </h4>
              <p className="mt-1 break-words text-sm font-bold leading-snug text-brand">
                {student.company}
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs text-slate-600">
                <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-brand" />
                <span>{student.location}</span>
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
        <button
          type="button"
          onClick={handleStartJourney}
          className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 sm:text-base"
        >
          Start your journey
          <ArrowRight className="h-4 w-4" />
        </button>

        {limitOnHome && remainingMobile > 0 && (
          <Link
            to="/placements"
            className="text-sm font-bold text-brand underline-offset-4 hover:underline sm:text-base"
          >
            <span className="sm:hidden">+{totalPlaced} more students placed</span>
            {remainingDesktop > 0 && (
              <span className="hidden sm:inline">
                +{totalPlaced} more students placed
              </span>
            )}
          </Link>
        )}
      </div>
    </div>
  );
}
