import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { confirmedPartners, contact } from '../lib/content';
import { GOOGLE_REVIEWS, PLACED_STUDENTS, type GoogleReview, type StudentPlacement } from '../data/students';
import { LogoStrip, Reveal } from '../components/MotionPrimitives';

const PlacementsPage = () => {
  const [activeSection, setActiveSection] = useState<'students' | 'reviews'>('students');

  useEffect(() => {
    document.title = `Placements | ${contact.companyName}`;
  }, []);

  return (
    <div className="bg-white">
      <section className="dots border-b border-slate-100 px-5 py-14 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <span className="inline-block rounded-full bg-soft px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand">
            Career Outcomes
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink md:text-5xl">
            Our <span className="text-brand">Placements</span>
          </h1>
          <p className="mt-4 text-base text-slate-600 md:text-lg">
            Our alumni are working across leading banks, NBFCs, fintechs, and corporate teams across India.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 md:py-16">
        <div className="mb-10 flex justify-center">
          <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => setActiveSection('students')}
              className={`rounded-full px-6 py-2.5 text-sm font-bold transition-colors ${
                activeSection === 'students'
                  ? 'bg-brand text-white shadow-sm'
                  : 'text-slate-600 hover:text-brand'
              }`}
            >
              Placed Students
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('reviews')}
              className={`rounded-full px-6 py-2.5 text-sm font-bold transition-colors ${
                activeSection === 'reviews'
                  ? 'bg-brand text-white shadow-sm'
                  : 'text-slate-600 hover:text-brand'
              }`}
            >
              Google Reviews
            </button>
          </div>
        </div>

        {activeSection === 'students' && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLACED_STUDENTS.map((student: StudentPlacement) => (
              <Reveal key={student.id}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl">
                  <div className="flex flex-col items-center text-center">
                    <img
                      src={student.image}
                      alt={student.name}
                      loading="lazy"
                      className="h-24 w-24 rounded-full border-2 border-brand/20 object-cover object-top"
                    />
                    <h3 className="mt-4 text-lg font-extrabold text-ink">{student.name}</h3>
                    <span className="mt-1 rounded-full bg-soft px-3 py-0.5 text-xs font-bold text-brand">
                      {student.company}
                    </span>
                    <p className="mt-2 text-xs font-medium text-slate-500">
                      {student.role} · {student.location}
                    </p>
                    {student.testimonial && (
                      <p className="mt-3 text-xs italic leading-relaxed text-slate-600">
                        &ldquo;{student.testimonial}&rdquo;
                      </p>
                    )}
                  </div>

                  {student.reviewVideo && (
                    <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-ink">
                      <video
                        controls
                        preload="none"
                        poster={student.image}
                        className="w-full"
                      >
                        <source src={student.reviewVideo} type="video/mp4" />
                        <track kind="captions" label="English captions" />
                      </video>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        )}

        {activeSection === 'reviews' && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {GOOGLE_REVIEWS.map((review: GoogleReview) => (
              <Reveal key={review.id}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                  <div>
                    <div className="flex items-center gap-1 text-brand">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      &ldquo;{review.content}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                    {review.avatar && (
                      <img
                        src={review.avatar}
                        alt={review.author}
                        loading="lazy"
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <div className="text-sm font-bold text-ink">{review.author}</div>
                      <div className="text-xs text-slate-500">{review.date}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <section className="border-t border-slate-100 bg-soft py-12">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="text-center text-2xl font-extrabold text-ink">
            Confirmed Hiring <span className="text-brand">Network</span>
          </h2>
          <LogoStrip logos={confirmedPartners} />
        </div>
      </section>
    </div>
  );
};

export default PlacementsPage;
