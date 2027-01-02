import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, GraduationCap, MessageCircle, Monitor } from 'lucide-react';
import { contact, courses } from '../lib/content';

export default function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const course = courses.find((c) => c.slug === slug);

  useEffect(() => {
    document.title = course
      ? `${course.name} | ${contact.companyName}`
      : `Course Not Found | ${contact.companyName}`;
  }, [course]);

  if (!course) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="text-3xl font-extrabold text-ink">Course not found</h1>
        <p className="mt-3 text-slate-600">
          The course you are looking for does not exist or may have moved.
        </p>
        <Link
          to="/courses"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <section className="dots border-b border-slate-100 px-5 py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            All Courses
          </Link>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink md:text-5xl">
            {course.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base text-slate-600 md:text-lg">
            {course.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
            <span className="inline-flex items-center gap-2 rounded-full bg-soft px-4 py-2 text-brand">
              <Monitor className="h-4 w-4" />
              {course.mode}
            </span>
            {course.duration && (
              <span className="inline-flex items-center gap-2 rounded-full bg-soft px-4 py-2 text-brand">
                <Clock className="h-4 w-4" />
                Duration: {course.duration}
              </span>
            )}
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-ink">
              <GraduationCap className="h-4 w-4 text-brand" />
              Eligibility: {course.eligibility}
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-ink">What You Will Learn</h2>
            <div className="mt-6 space-y-3">
              {course.topics.map((topic) => (
                <div
                  key={topic}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand" />
                  <span className="text-sm font-medium text-ink md:text-base">{topic}</span>
                </div>
              ))}
            </div>

            {course.faculty && course.faculty.length > 0 && (
              <div className="mt-10">
                <h2 className="text-2xl font-extrabold text-ink">Faculty</h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {course.faculty.map((f) => (
                    <div
                      key={f.name}
                      className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4"
                    >
                      {f.photo && (
                        <img
                          src={f.photo}
                          alt={f.name}
                          className="h-14 w-14 rounded-full object-cover"
                        />
                      )}
                      <div>
                        <div className="font-bold text-ink">{f.name}</div>
                        <div className="text-xs text-slate-500">{f.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-[20px] border border-brand/15 bg-soft p-6 text-ink shadow-sm sm:p-8">
              <span className="text-xs font-bold uppercase tracking-widest text-brand">
                Enroll or Enquire
              </span>
              <h3 className="mt-2 text-2xl font-extrabold text-ink">Book a Free Demo Class</h3>
              <p className="mt-2 text-sm text-slate-600">
                Fees and next batch dates are shared directly with students on inquiry.
              </p>

              <div className="mt-6 space-y-3">
                <Link
                  to="/contact"
                  className="block w-full rounded-full bg-brand px-6 py-3.5 text-center text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                >
                  Request Free Demo Class
                </Link>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-brand/30 bg-white px-6 py-3.5 text-sm font-bold text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
