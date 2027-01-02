import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, GraduationCap } from 'lucide-react';
import { contact, courses } from '../lib/content';
import { Reveal } from '../components/MotionPrimitives';

export default function CoursesPage() {
  useEffect(() => {
    document.title = `Courses | ${contact.companyName}`;
  }, []);

  return (
    <div className="bg-white">
      <section className="dots border-b border-slate-100 px-5 py-14 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <span className="inline-block rounded-full bg-soft px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand">
            Live &amp; Online Programs
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink md:text-5xl">
            Our <span className="text-brand">Courses</span>
          </h1>
          <p className="mt-4 text-base text-slate-600 md:text-lg">
            Practical, mentor-led training designed to take you from campus to corporate with free placement support.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 md:py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {courses.map((course, idx) => (
            <Reveal key={course.slug}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold ${
                        idx % 2 === 0 ? 'bg-brand text-white' : 'bg-ink text-white'
                      }`}
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      {course.mode}
                    </span>
                    <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
                      {course.duration && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-soft px-3 py-1 text-brand">
                          <Clock className="h-3.5 w-3.5" />
                          {course.duration}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                        <GraduationCap className="h-3.5 w-3.5" />
                        {course.eligibility}
                      </span>
                    </div>
                  </div>

                  <h2 className="mt-5 text-2xl font-extrabold text-ink">{course.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{course.summary}</p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5 text-sm text-slate-700">
                    {course.topics.slice(0, 4).map((topic) => (
                      <li key={topic} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 pt-4">
                  <Link
                    to={`/courses/${course.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                  >
                    View Syllabus
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-full border border-slate-300 px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-brand hover:text-brand"
                  >
                    Ask Fee on WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
