import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Briefcase, Building2, CheckCircle2, GraduationCap, Handshake, Shield, Target, Users, Zap } from 'lucide-react';
import { contact, whyChooseKg } from '../lib/content';
import { PageHeader } from '../components/PageHeader';
import { Section } from '../components/ui/section';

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
      <PageHeader
        title={
          <>
            Why <span className="text-brand">KG Training &amp; Placements</span>
          </>
        }
        subtitle="Bridging ambitious learners and corporate hiring teams with practical online training."
      >
        <div className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setActiveTab('students')}
            className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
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
            className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
              activeTab === 'corporates'
                ? 'bg-brand text-white'
                : 'text-slate-600 hover:text-brand'
            }`}
          >
            Corporates
          </button>
        </div>
      </PageHeader>

      <Section firstAfterHeader className="bg-white">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="h-full rounded-[20px] border border-brand/15 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-soft text-brand">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-extrabold text-brand">{f.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          {whyChooseKg.map((item) => (
            <div key={item.title} className="rounded-[20px] border border-brand/15 bg-soft p-5 sm:p-6">
              <CheckCircle2 className="h-5 w-5 text-brand" />
              <h3 className="mt-3 text-base font-extrabold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-slate-100 bg-white text-center text-ink">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand shadow-sm">
            <Handshake className="h-6 w-6" />
          </div>
          <h2 className="mt-3 text-2xl font-extrabold md:text-3xl">Partner With Us</h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600 md:text-base">
            Hiring for banking, finance, sales, or digital marketing roles, or hosting a college placement workshop? Connect with our team in Bathinda.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white"
            >
              <Building2 className="h-4 w-4" />
              Corporate Partnership Inquiry
            </Link>
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-white px-6 py-3 text-sm font-bold text-brand hover:bg-brand hover:text-white"
            >
              <Briefcase className="h-4 w-4" />
              WhatsApp Our Team
            </a>
          </div>
        </div>
      </Section>
    </div>
  );
}
