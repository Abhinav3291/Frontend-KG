import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, GraduationCap, MessageCircle, Monitor } from 'lucide-react';
import { contact, courses } from '../lib/content';
import { PageHeader } from '../components/PageHeader';
import { Section } from '../components/ui/section';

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
      <Section className="bg-white text-center">
        <h1 className="text-3xl font-extrabold text-ink">Course not found</h1>
        <p className="mt-2 text-slate-600">
          The course you are looking for does not exist or may have moved.
        </p>
        <Link
          to="/courses"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
        </Link>
      </Section>
    );
  }

  return (
    <div className="bg-white">
      <PageHeader title={course.name} subtitle={course.summary}>
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold sm:text-sm">
          <Link
            to="/courses"
            className="inline-flex items-center gap-1 rounded-full border border-brand/20 bg-white px-3.5 py-1.5 text-brand hover:bg-soft"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Courses
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-soft px-3.5 py-1.5 text-brand">
            <Monitor className="h-3.5 w-3.5" />
            {course.mode}
          </span>
          {course.duration && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-soft px-3.5 py-1.5 text-brand">
              <Clock className="h-3.5 w-3.5" />
              {course.duration}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-1.5 text-ink">
            <GraduationCap className="h-3.5 w-3.5 text-brand" />
            {course.eligibility}
          </span>
        </div>
      </PageHeader>

      <Section firstAfterHeader className="bg-white">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="mb-4 text-2xl font-extrabold text-ink">What You Will Learn</h2>
            <div className="space-y-2.5">
              {course.topics.map((topic) => (
                <div
                  key={topic}
                  className="flex items-start gap-3 rounded-[20px] border border-brand/15 bg-white p-4 shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand" />
                  <span className="text-sm font-medium text-ink md:text-base">{topic}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-20 rounded-[20px] border border-brand/15 bg-soft p-5 text-ink shadow-sm sm:p-6">
              <span className="text-xs font-bold uppercase tracking-widest text-brand">
                Enroll or Enquire
              </span>
              <h3 className="mt-1.5 text-2xl font-extrabold text-ink">
                Book a Free Demo Class
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Fees and next batch dates are shared directly with students on inquiry.
              </p>

              <div className="mt-5 space-y-3">
                <Link
                  to="/contact"
                  className="block w-full rounded-full bg-brand px-6 py-3 text-center text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                >
                  Request Free Demo Class
                </Link>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-brand/30 bg-white px-6 py-3 text-sm font-bold text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
