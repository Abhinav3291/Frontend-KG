import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  CheckCircle2,
  Download,
  GraduationCap,
  Home as HomeIcon,
  MapPin,
  Play,
  Star,
  Wrench,
} from 'lucide-react';
import {
  downloads,
  faqs,
  howItWorksSteps,
  stats,
  whyChooseKg,
} from '../lib/content';
import { EVENTS } from '../data/events';
import { GOOGLE_REVIEWS, PLACED_STUDENTS } from '../data/students';
import CardRing from './CardRing';
import { Reveal } from './MotionPrimitives';
import SuccessStories from './SuccessStories';

const whyIcons = [Briefcase, Wrench, GraduationCap, HomeIcon];

function ReviewVideoCard({
  name,
  role,
  company,
  location,
  image,
  testimonial,
  videoSrc,
}: {
  name: string;
  role: string;
  company: string;
  location: string;
  image: string;
  testimonial?: string;
  videoSrc: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl">
      <div className="relative aspect-video w-full bg-ink">
        {playing ? (
          <video
            src={videoSrc}
            poster={image}
            controls
            autoPlay
            playsInline
            className="h-full w-full object-cover"
          >
            <track kind="captions" label="English captions" />
          </video>
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play review video from ${name}`}
            className="group relative h-full w-full text-left"
          >
            <img
              src={image}
              alt={`${name} placed at ${company}`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-ink/35 transition-colors group-hover:bg-ink/25">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-xl transition-transform group-hover:scale-110">
                <Play className="ml-0.5 h-6 w-6 fill-current" />
              </span>
            </div>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-extrabold text-ink">{name}</h3>
          <span className="rounded-full bg-soft px-3 py-1 text-xs font-bold text-brand">
            {company}
          </span>
        </div>
        <p className="mt-1 text-xs font-medium text-slate-500">
          {role} · {location}
        </p>
        {testimonial && (
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            &ldquo;{testimonial}&rdquo;
          </p>
        )}
      </div>
    </div>
  );
}

export function HomeMiddleSections() {
  const videoStories = PLACED_STUDENTS.filter((s) => s.reviewVideo);
  const eventsList = EVENTS.filter((e) => e.type === 'event').slice(0, 3);
  const collegeVisits = EVENTS.filter((e) => e.type === 'college-visit').slice(0, 3);

  return (
    <>
      {/* 3. Stats */}
      <section className="bg-soft py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl bg-brand p-8 text-center text-white shadow-lg shadow-brand/15"
                >
                  <div className="text-4xl font-extrabold tracking-tight md:text-5xl">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm font-semibold uppercase tracking-wider text-white/85">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Courses ring + cards */}
      <section className="dots bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-brand">
                Live Online Programs
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink md:text-5xl">
                Job-Ready <span className="text-brand">Courses</span>
              </h2>
              <p className="mt-3 text-base text-slate-600 md:text-lg">
                Spin the cards or explore any program below to view the full syllabus and eligibility.
              </p>
            </div>
          </Reveal>

          <div className="mt-10">
            <CardRing />
          </div>
        </div>
      </section>

      {/* 5. Why students choose KG */}
      <section className="bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-brand">
                The KG Advantage
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink md:text-5xl">
                Why Students <span className="text-brand">Choose KG</span>
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {whyChooseKg.map((item, idx) => {
                const Icon = whyIcons[idx % whyIcons.length];
                return (
                  <div
                    key={item.title}
                    className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-extrabold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. How it works */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-brand">
                Step by Step
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink md:text-5xl">
                How It <span className="text-brand">Works</span>
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {howItWorksSteps.map((s) => (
                <div
                  key={s.step}
                  className="flex flex-col justify-between rounded-3xl bg-ink p-7 text-white shadow-lg"
                >
                  <span className="text-4xl font-extrabold text-brand-light">{s.step}</span>
                  <div className="mt-8">
                    <h3 className="text-xl font-extrabold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {s.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Our Alumni Placed */}
      <SuccessStories />

      {/* 8. Student stories: photos with review videos */}
      <section className="bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand">
                  Real Voices
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink md:text-5xl">
                  Student <span className="text-brand">Stories</span>
                </h2>
              </div>
              <Link
                to="/placements"
                className="rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-bold text-ink transition-colors hover:border-brand hover:text-brand"
              >
                View All Placements
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {videoStories.map((story) => (
                <ReviewVideoCard
                  key={story.id}
                  name={story.name}
                  role={story.role}
                  company={story.company}
                  location={story.location}
                  image={story.image}
                  testimonial={story.testimonial}
                  videoSrc={story.reviewVideo!}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9A. Events */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand">
                  Community &amp; Recognition
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
                  KG <span className="text-brand">Events</span>
                </h2>
              </div>
              <Link
                to="/events"
                className="rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-bold text-ink transition-colors hover:border-brand hover:text-brand"
              >
                All Events
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {eventsList.map((ev) => (
                <div
                  key={ev.id}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl"
                >
                  <img
                    src={ev.photos[0]}
                    alt={ev.title}
                    loading="lazy"
                    className="h-52 w-full object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-brand">
                      <MapPin className="h-3.5 w-3.5" />
                      {ev.place}
                    </div>
                    <h3 className="mt-2 text-lg font-extrabold text-ink">{ev.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{ev.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9B. College Visits */}
      <section className="bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand">
                  Campus Outreach
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
                  College <span className="text-brand">Visits</span>
                </h2>
              </div>
              <Link
                to="/events"
                className="rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-bold text-ink transition-colors hover:border-brand hover:text-brand"
              >
                Explore All Visits
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {collegeVisits.map((visit) => (
                <div
                  key={visit.id}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl"
                >
                  <img
                    src={visit.photos[0]}
                    alt={visit.title}
                    loading="lazy"
                    className="h-52 w-full object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-brand">
                      <MapPin className="h-3.5 w-3.5" />
                      {visit.place}
                    </div>
                    <h3 className="mt-2 text-lg font-extrabold text-ink">{visit.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{visit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function HomeBottomSections() {
  const [availableDownloads, setAvailableDownloads] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      downloads.map(async (item) => {
        try {
          const res = await fetch(item.path, { method: 'HEAD' });
          const contentType = res.headers.get('content-type') || '';
          return res.ok && contentType.includes('pdf') ? item.path : null;
        } catch {
          return null;
        }
      })
    ).then((results) => {
      if (cancelled) return;
      setAvailableDownloads(
        results.filter((p): p is NonNullable<typeof p> => Boolean(p))
      );
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      {/* 11. Google Reviews */}
      <section className="bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-brand">
                Student Feedback
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
                Google <span className="text-brand">Reviews</span>
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {GOOGLE_REVIEWS.map((rev) => (
                <div
                  key={rev.id}
                  className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
                >
                  <div>
                    <div className="flex items-center gap-1 text-brand">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      &ldquo;{rev.content}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                    {rev.avatar && (
                      <img
                        src={rev.avatar}
                        alt={rev.author}
                        loading="lazy"
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <div className="text-sm font-bold text-ink">{rev.author}</div>
                      <div className="text-xs text-slate-500">{rev.date}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 12. Downloads */}
      {availableDownloads.length > 0 && (
        <section className="bg-white py-14">
          <div className="mx-auto max-w-5xl px-5">
            <Reveal>
              <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-ink p-8 text-white md:flex-row md:p-10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-light">
                    Course Information
                  </span>
                  <h2 className="mt-1 text-2xl font-extrabold md:text-3xl">
                    Download Our Brochure
                  </h2>
                  <p className="mt-2 text-sm text-slate-300">
                    Get the complete overview of our programs, syllabus, and placement support.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {downloads
                    .filter((d) => availableDownloads.includes(d.path))
                    .map((d) => (
                      <a
                        key={d.path}
                        href={d.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                      >
                        <Download className="h-4 w-4" />
                        {d.label}
                      </a>
                    ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 13. FAQ */}
      <section className="dots bg-white py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-5">
          <Reveal>
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-brand">
                Common Questions
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
                Frequently Asked <span className="text-brand">Questions</span>
              </h2>
            </div>

            <div className="mt-10 space-y-3">
              {faqs.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink">
                    <span className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-brand" />
                      {item.question}
                    </span>
                    <span className="text-xl font-bold text-brand transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pl-7 text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
