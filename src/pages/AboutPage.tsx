import { useEffect } from 'react';
import { Award, BookOpen, Handshake, ShieldCheck, Users } from 'lucide-react';
import { contact, registrations, teamMembers } from '../lib/content';
import { PageHeader } from '../components/PageHeader';
import { Section } from '../components/ui/section';
import OpeningStorySection from '../components/OpeningStorySection';
import InstructorSection from '../components/InstructorSection';

export default function AboutPage() {
  useEffect(() => {
    document.title = `About | ${contact.companyName}`;
  }, []);

  return (
    <div className="bg-white">
      <PageHeader
        title={
          <>
            About <span className="text-brand">KG Training &amp; Placements</span>
          </>
        }
        subtitle="Bridging degrees and corporate careers from campus to corporate."
      />

      <Section firstAfterHeader className="border-b border-slate-100 bg-white">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[20px] border border-brand/15 bg-soft shadow-sm">
              <img
                src="/images/about.png"
                alt="KG Training & Placements team"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-slate-600 lg:col-span-7 md:text-base">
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
      </Section>

      {/* Story, Vision, Promise */}
      <Section className="bg-white">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          <div className="h-full rounded-[20px] border border-brand/15 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-soft text-brand">
              <BookOpen className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-brand">Our Story</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Started with a clear focus on closing the employability gap in Punjab and beyond, growing into a trusted platform for job-oriented education.
            </p>
          </div>

          <div className="h-full rounded-[20px] border border-brand/15 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-soft text-brand">
              <Users className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-brand">Our Vision</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              To be the gateway to success where every motivated student has access to practical training and genuine career opportunities.
            </p>
          </div>

          <div className="h-full rounded-[20px] border border-brand/15 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-soft text-brand">
              <Handshake className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-brand">Our Promise</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Practical-first training, honest guidance, and free placement support for every learner who commits to building their skills.
            </p>
          </div>
        </div>
      </Section>

      {/* Registrations */}
      <Section className="bg-white">
        <h2 className="mb-4 text-center text-2xl font-extrabold text-ink md:text-3xl">
          Registrations &amp; <span className="text-brand">Certifications</span>
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {registrations.map((reg) => (
            <div
              key={reg.title}
              className="rounded-[20px] border border-brand/15 bg-white p-5 shadow-sm sm:p-6"
            >
              <ShieldCheck className="h-6 w-6 text-brand" />
              <h3 className="mt-3 text-lg font-extrabold text-ink">{reg.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{reg.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section className="bg-white">
        <h2 className="mb-4 text-center text-2xl font-extrabold text-ink md:text-3xl">
          Meet Our <span className="text-brand">Team</span>
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="overflow-hidden rounded-[20px] border border-brand/15 bg-white shadow-sm"
            >
              <div className="aspect-[4/4] w-full overflow-hidden bg-soft">
                <img
                  src={member.photo}
                  alt={`${member.name} — ${member.role}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="text-lg font-extrabold text-ink">{member.name}</h3>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-brand sm:text-sm">
                  <Award className="h-4 w-4" />
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Sukhpreet Sir & Founder's Voice */}
      <InstructorSection />
      <OpeningStorySection />
    </div>
  );
}
