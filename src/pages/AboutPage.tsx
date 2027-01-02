import { useEffect } from 'react';
import { Award, BookOpen, Handshake, ShieldCheck, Users } from 'lucide-react';
import { contact, registrations, teamMembers } from '../lib/content';
import { Reveal } from '../components/MotionPrimitives';
import OpeningStorySection from '../components/OpeningStorySection';
import InstructorSection from '../components/InstructorSection';

export default function AboutPage() {
  useEffect(() => {
    document.title = `About | ${contact.companyName}`;
  }, []);

  return (
    <div className="bg-white">
      <section className="dots border-b border-slate-100 px-4 py-6 text-center sm:px-6 md:py-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-ink md:text-[36px]">
            About <span className="text-brand">KG Training &amp; Placements</span>
          </h1>
          <p className="mt-1 truncate text-sm text-slate-600 md:text-base">
            Bridging degrees and corporate careers from campus to corporate.
          </p>
        </div>
      </section>

      <section className="border-b border-slate-100 px-4 py-12 sm:px-6 md:py-[72px] lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-soft shadow-xl">
              <img
                src="/images/about.png"
                alt="KG Training & Placements team"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-slate-600 lg:col-span-7 md:text-lg">
            <h2 className="text-2xl font-extrabold text-ink">
              Bridging Degrees and Corporate Careers
            </h2>
            <p>
              <strong className="text-ink">{contact.companyName}</strong> is dedicated to bridging the gap between ambitious students and corporate opportunities across banking, finance, digital marketing, and stock markets.
            </p>
            <p>
              Many graduates hold degrees but lack the practical workflows and interview readiness that employers expect. We solve that through live online sessions led by working professionals.
            </p>
            <p>
              From practical tools and weekly assessments to scored mock interviews and placement referrals, we support students at every step of their transition from campus to corporate.
            </p>
          </div>
        </div>
      </section>

      {/* Story, Vision, Promise */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:py-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Reveal>
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-ink">Our Story</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Started with a clear focus on closing the employability gap in Punjab and beyond, growing into a trusted platform for job-oriented education.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-ink">Our Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                To be the gateway to success where every motivated student has access to practical training and genuine career opportunities.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
                <Handshake className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-ink">Our Promise</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Practical-first training, honest guidance, and free placement support for every learner who commits to building their skills.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Registrations */}
      <section className="bg-soft py-14">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              Recognitions
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-ink">
              Registrations &amp; <span className="text-brand">Certifications</span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {registrations.map((reg) => (
              <div
                key={reg.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <ShieldCheck className="h-7 w-7 text-brand" />
                <h3 className="mt-4 text-lg font-extrabold text-ink">{reg.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{reg.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:py-20">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-brand">
            Leadership
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-ink md:text-4xl">
            Meet Our <span className="text-brand">Team</span>
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {teamMembers.map((member) => (
            <Reveal key={member.name}>
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl">
                <img
                  src={member.photo}
                  alt={`${member.name} — ${member.role}`}
                  loading="lazy"
                  className="h-72 w-full object-cover object-top"
                />
                <div className="p-6 text-center">
                  <h3 className="text-xl font-extrabold text-ink">{member.name}</h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                    <Award className="h-4 w-4" />
                    {member.role}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Sukhpreet Sir & Founder's Voice */}
      <InstructorSection />
      <OpeningStorySection />
    </div>
  );
}
