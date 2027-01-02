import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { PLACED_STUDENTS } from '../data/students';

export default function SuccessStoriesSection() {
  const [selectedCompany, setSelectedCompany] = useState<string>('All');
  const location = useLocation();
  const navigate = useNavigate();

  const companies = useMemo(() => {
    const unique = Array.from(new Set(PLACED_STUDENTS.map((s) => s.company)));
    return ['All', ...unique];
  }, []);

  const featured = PLACED_STUDENTS[0];
  const gridStudents = useMemo(() => {
    return selectedCompany === 'All'
      ? PLACED_STUDENTS
      : PLACED_STUDENTS.filter((s) => s.company === selectedCompany);
  }, [selectedCompany]);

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
    <div className="space-y-8">
      {/* Large Featured Placement */}
      {featured && (
        <div className="flex flex-col items-center gap-6 rounded-[20px] border border-brand/15 bg-white p-5 shadow-sm sm:flex-row sm:p-6">
          <img
            src={featured.image}
            alt={featured.name}
            loading="lazy"
            className="h-24 w-24 flex-shrink-0 rounded-full border-2 border-brand/20 object-cover object-top md:h-28 md:w-28"
          />
          <div className="flex-1 text-center sm:text-left">
            <span className="inline-block rounded-full bg-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand">
              Featured Placement
            </span>
            <h3 className="mt-2 text-2xl font-extrabold text-ink">{featured.name}</h3>
            <p className="mt-1 text-sm font-bold text-brand">{featured.company}</p>
            <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-600">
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

      {/* Company Filter */}
      <div className="flex flex-wrap items-center gap-2">
        {companies.map((company) => (
          <button
            key={company}
            type="button"
            onClick={() => setSelectedCompany(company)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
              selectedCompany === company
                ? 'bg-brand text-white shadow-sm'
                : 'border border-brand/15 bg-white text-ink hover:border-brand hover:text-brand'
            }`}
          >
            {company}
          </button>
        ))}
      </div>

      {/* Placed Students Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {gridStudents.map((student) => (
          <div
            key={student.id}
            className="flex h-full items-center gap-4 rounded-[20px] border border-brand/15 bg-white p-5 shadow-sm"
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

      <div className="text-center">
        <button
          type="button"
          onClick={handleStartJourney}
          className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 sm:text-base"
        >
          Start your journey
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
