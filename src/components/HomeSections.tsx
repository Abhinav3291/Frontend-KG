import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Download,
  ExternalLink,
  GraduationCap,
  Home as HomeIcon,
  MapPin,
  Play,
  Star,
  Wrench,
} from 'lucide-react';
import {
  faqs,
  howItWorksSteps,
  whyChooseKg,
} from '../lib/content';
import { EVENT_GALLERY, OTHER_ASSETS, REVIEW_VIDEOS } from '../lib/assets';
import { EVENTS } from '../data/events';
import { GOOGLE_REVIEWS } from '../data/students';
import CoursesGrid from './CoursesGrid';
import { Reveal } from './MotionPrimitives';
import SuccessStoriesSection from './SuccessStoriesSection';

const whyIcons = [Briefcase, Wrench, GraduationCap, HomeIcon];

function GoogleGMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 flex-shrink-0">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function StudentReviewsVideos() {
  const [loadedIndices, setLoadedIndices] = useState<Record<number, boolean>>({});
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const handleActivate = (idx: number) => {
    setLoadedIndices((prev) => ({ ...prev, [idx]: true }));
    videoRefs.current.forEach((v, i) => {
      if (v && i !== idx && !v.paused) {
        v.pause();
      }
    });
  };

  const handlePlay = (idx: number) => {
    videoRefs.current.forEach((v, i) => {
      if (v && i !== idx && !v.paused) {
        v.pause();
      }
    });
  };

  return (
    <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
      {REVIEW_VIDEOS.map((video, idx) => (
        <div
          key={video.src}
          className="w-[82%] flex-shrink-0 snap-center overflow-hidden rounded-[20px] border border-brand/15 bg-white shadow-sm md:w-auto"
        >
          <div className="relative aspect-video w-full bg-soft">
            {loadedIndices[idx] ? (
              <video
                ref={(el) => {
                  videoRefs.current[idx] = el;
                }}
                src={video.src}
                poster={OTHER_ASSETS.officePhoto}
                controls
                autoPlay
                playsInline
                onPlay={() => handlePlay(idx)}
                className="h-full w-full object-cover"
              >
                <track kind="captions" label="Student review captions" />
              </video>
            ) : (
              <button
                type="button"
                onClick={() => handleActivate(idx)}
                aria-label={`Play student review ${idx + 1}`}
                className="group relative h-full w-full"
              >
                <img
                  src={OTHER_ASSETS.officePhoto}
                  alt={`Student review ${idx + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-ink/35 transition-colors group-hover:bg-ink/20">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-xl transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </div>
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export function HomeMiddleSections() {
  const eventsList = EVENTS.filter((e) => e.type === 'event').slice(0, 3);
  const collegeVisits = EVENTS.filter((e) => e.type === 'college-visit').slice(0, 3);
  const galleryPreview = EVENT_GALLERY.flatMap((g) =>
    g.photos.map((p) => ({ ...p, folder: g.folder }))
  ).slice(0, 6);

  return (
    <>
      {/* Courses 2x2 Grid */}
      <section className="dots bg-white py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-ink md:text-4xl">
                  Job-Ready <span className="text-brand">Courses</span>
                </h2>
                <p className="mt-1 text-sm text-slate-600 md:text-base">
                  Practical live online training with free placement support.
                </p>
              </div>
              {OTHER_ASSETS.brochurePdf && (
                <div className="flex flex-wrap gap-2">
                  <a
                    href={OTHER_ASSETS.brochurePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-white px-4 py-2 text-xs font-bold text-brand transition-colors hover:bg-soft sm:text-sm"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    View brochure
                  </a>
                  <a
                    href={OTHER_ASSETS.brochurePdf}
                    download
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand/90 sm:text-sm"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                </div>
              )}
            </div>
          </Reveal>

          <div className="mt-6">
            <CoursesGrid />
          </div>
        </div>
      </section>

      {/* Why students choose KG */}
      <section className="bg-soft py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-ink md:text-4xl">
              Why Students <span className="text-brand">Choose KG</span>
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
              {whyChooseKg.map((item, idx) => {
                const Icon = whyIcons[idx % whyIcons.length];
                return (
                  <div
                    key={item.title}
                    className="flex h-full flex-col rounded-[20px] border border-brand/15 bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-soft text-brand">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold text-brand">{item.title}</h3>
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

      {/* How it works (light cards) */}
      <section className="bg-white py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-ink md:text-4xl">
              How It <span className="text-brand">Works</span>
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
              {howItWorksSteps.map((s) => (
                <div
                  key={s.step}
                  className="flex h-full flex-col justify-between rounded-[20px] border border-brand/15 bg-soft p-5 shadow-sm sm:p-6"
                >
                  <span className="text-3xl font-extrabold text-brand">{s.step}</span>
                  <div className="mt-4">
                    <h3 className="text-lg font-extrabold text-ink">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {s.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Success Stories */}
      <section className="bg-soft py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-ink md:text-4xl">
                  Success <span className="text-brand">Stories</span>
                </h2>
                <p className="mt-1 text-sm text-slate-600 md:text-base">
                  Students placed across banks, NBFCs, and corporate teams.
                </p>
              </div>
              <Link
                to="/placements"
                className="rounded-full border border-brand/30 bg-white px-5 py-2 text-sm font-bold text-brand transition-colors hover:bg-brand hover:text-white"
              >
                View All Placements
              </Link>
            </div>

            <SuccessStoriesSection />
          </Reveal>
        </div>
      </section>

      {/* Student Reviews (Videos only — no names/companies/quotes) */}
      {REVIEW_VIDEOS.length > 0 && (
        <section className="bg-white py-8 md:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-ink md:text-4xl">
                Student <span className="text-brand">Reviews</span>
              </h2>
              <StudentReviewsVideos />
            </Reveal>
          </div>
        </section>
      )}

      {/* Google Reviews */}
      <section className="bg-soft py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="text-2xl font-extrabold tracking-tight text-ink md:text-4xl">
                Google <span className="text-brand">Reviews</span>
              </h2>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-3.5 py-1.5 text-xs font-bold text-ink shadow-sm">
                <GoogleGMark />
                Verified Reviews
              </span>
            </div>

            <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
              {GOOGLE_REVIEWS.map((rev) => (
                <article
                  key={rev.id}
                  className="flex h-full w-[84%] flex-shrink-0 snap-center flex-col justify-between rounded-[20px] border border-brand/15 bg-white p-5 shadow-sm sm:p-6 md:w-auto"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <GoogleGMark />
                      {typeof rev.rating === 'number' && rev.rating > 0 && (
                        <div className="flex items-center gap-0.5 text-amber-500">
                          {Array.from({ length: rev.rating }).map((_, idx) => (
                            <Star key={idx} className="h-4 w-4 fill-current" />
                          ))}
                        </div>
                      )}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-700">
                      &ldquo;{rev.content}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-soft text-sm font-extrabold text-brand">
                      {rev.author.charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <div className="text-sm font-extrabold text-ink">{rev.author}</div>
                      <div className="text-xs text-slate-500">{rev.date}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery Preview (6 photos) */}
      <section className="bg-white py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-ink md:text-4xl">
                  Event <span className="text-brand">Gallery</span>
                </h2>
                <p className="mt-1 text-sm text-slate-600 md:text-base">
                  Highlights from college workshops, ceremonies, and community events.
                </p>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-white px-5 py-2 text-sm font-bold text-brand transition-colors hover:bg-brand hover:text-white"
              >
                Open Full Gallery
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {galleryPreview.map((photo, idx) => (
                <Link
                  key={`${photo.folder}-${photo.name}-${idx}`}
                  to="/gallery"
                  className="group overflow-hidden rounded-[20px] border border-brand/15 bg-soft shadow-sm"
                >
                  <img
                    src={photo.optimizedSrc}
                    alt={`${photo.folder} — ${photo.name}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Events & College Visits */}
      <section className="bg-soft py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <h2 className="text-2xl font-extrabold tracking-tight text-ink md:text-4xl">
                Events &amp; <span className="text-brand">College Visits</span>
              </h2>
              <Link
                to="/events"
                className="rounded-full border border-brand/30 bg-white px-5 py-2 text-sm font-bold text-brand transition-colors hover:bg-brand hover:text-white"
              >
                All Events
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
              {[...eventsList.slice(0, 1), ...collegeVisits.slice(0, 2)].map((ev) => (
                <div
                  key={ev.id}
                  className="flex h-full flex-col overflow-hidden rounded-[20px] border border-brand/15 bg-white shadow-sm"
                >
                  <img
                    src={ev.photos[0]}
                    alt={ev.title}
                    loading="lazy"
                    className="h-48 w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-brand">
                      <MapPin className="h-3.5 w-3.5" />
                      {ev.place}
                    </div>
                    <h3 className="mt-2 text-lg font-extrabold text-ink">{ev.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600">{ev.description}</p>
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
  return (
    <section className="dots bg-white py-8 md:py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-center text-2xl font-extrabold tracking-tight text-ink md:text-4xl">
            Frequently Asked <span className="text-brand">Questions</span>
          </h2>

          <div className="mt-6 space-y-3">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="group rounded-[20px] border border-brand/15 bg-white p-5 shadow-sm"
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
  );
}
