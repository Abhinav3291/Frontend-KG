import { useEffect } from 'react';
import { confirmedPartners, contact } from '../lib/content';
import { LogoStrip } from '../components/MotionPrimitives';
import SuccessStoriesSection from '../components/SuccessStoriesSection';

const PlacementsPage = () => {
  useEffect(() => {
    document.title = `Placements | ${contact.companyName}`;
  }, []);

  return (
    <div className="bg-white">
      <section className="dots border-b border-slate-100 px-4 pb-4 pt-4 text-center sm:px-6 md:pb-5 md:pt-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-ink md:text-[36px]">
            Our <span className="text-brand">Placements</span>
          </h1>
          <p className="mt-1 truncate text-sm text-slate-600 md:text-base">
            Real students placed across leading banks, NBFCs, and corporate teams.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
        <SuccessStoriesSection />
      </section>

      <section className="border-t border-slate-100 bg-soft py-12 md:py-[72px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
