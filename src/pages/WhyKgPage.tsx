import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Briefcase, Building2, CheckCircle2, GraduationCap, Handshake, Shield, Target, Users, Zap } from 'lucide-react';
import { contact, whyChooseKg } from '../lib/content';
import { Reveal } from '../components/MotionPrimitives';

const studentFeatures = [
  {
    icon: GraduationCap,
    title: 'Comprehensive Training',
    description: 'Practical knowledge and job-ready skillsets for banking, finance, digital marketing, and corporate roles.',
  },
  {
    icon: Users,
    title: 'Expert Mentors',
    description: 'Learn directly from working professionals who understand real industry expectations.',
  },
  {
    icon: Award,
    title: 'Strong Alumni Network',
    description: 'Connect with guest speakers and KG alumni already working in top organizations.',
  },
];

const corporateFeatures = [
  {
    icon: Target,
    title: 'Industry-Ready Talent',
    description: 'Pre-screened candidates with practical knowledge and clarity on corporate roles.',
  },
  {
    icon: Shield,
    title: 'Quality Assurance',
    description: 'Evaluated, motivated candidates helping reduce hiring friction and early attrition.',
  },
  {
    icon: Zap,
    title: 'Hassle-Free Hiring',
    description: 'Streamlined campus-to-corporate hiring support for executive and entry-level roles.',
  },
];

export default function WhyKgPage() {
  const [activeTab, setActiveTab] = useState<'students' | 'corporates'>('students');

  useEffect(() => {
    document.title = `Why KG | ${contact.companyName}`;
  }, []);

  const features = activeTab === 'students' ? studentFeatures : corporateFeatures;

  return (
    <div className="bg-white">
      <section className="dots border-b border-slate-100 px-5 py-14 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <span className="inline-block rounded-full bg-soft px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand">
            Built For Outcomes
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink md:text-5xl">
            Why <span className="text-brand">KG Training &amp; Placements</span>
          </h1>
          <p className="mt-4 text-base text-slate-600 md:text-lg">
            Bridging ambitious learners and corporate hiring teams with practical, live online training.
          </p>

          <div className="mt-8 inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab('students')}
              className={`rounded-full px-6 py-2.5 text-sm font-bold transition-colors ${
                activeTab === 'students'
                  ? 'bg-brand text-white'
                  : 'text-slate-600 hover:text-brand'
              }`}
            >
              Existing &amp; New Students
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('corporates')}
              className={`rounded-full px-6 py-2.5 text-sm font-bold transition-colors ${
                activeTab === 'corporates'
                  ? 'bg-brand text-white'
                  : 'text-slate-600 hover:text-brand'
              }`}
            >
              Corporates
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Reveal key={f.title}>
                <div className="h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-xl">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-xl font-extrabold text-ink">{f.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseKg.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl bg-soft p-6"
            >
              <CheckCircle2 className="h-6 w-6 text-brand" />
              <h3 className="mt-4 text-lg font-extrabold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Partner With Us */}
      <section className="bg-ink py-16 text-white">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white">
            <Handshake className="h-7 w-7" />
          </div>
          <h2 className="mt-5 text-3xl font-extrabold md:text-4xl">Partner With Us</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 md:text-base">
            Hiring for banking, finance, sales, or digital marketing roles, or hosting a college placement workshop? Connect with our team in Bathinda.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white"
            >
              <Building2 className="h-4 w-4" />
              Corporate Partnership Inquiry
            </Link>
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-bold text-white hover:bg-white/20"
            >
              <Briefcase className="h-4 w-4" />
              WhatsApp Our Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
