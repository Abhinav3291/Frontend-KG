import { useEffect } from 'react';
import { confirmedPartners, contact } from '../lib/content';
import { LogoStrip } from '../components/MotionPrimitives';
import SuccessStoriesSection from '../components/SuccessStoriesSection';
import { PageHeader } from '../components/PageHeader';
import { Section } from '../components/ui/section';

const PlacementsPage = () => {
  useEffect(() => {
    document.title = `Placements | ${contact.companyName}`;
  }, []);

  return (
    <div className="bg-white">
      <PageHeader
        title={
          <>
            Our <span className="text-brand">Placements</span>
          </>
        }
        subtitle="Real students placed across leading banks, NBFCs, and corporate teams."
      />

      <Section firstAfterHeader className="bg-white">
        <SuccessStoriesSection fadeColorClass="from-white" />
      </Section>

      <Section className="border-t border-slate-100 bg-white">
        <h2 className="mb-4 text-center text-2xl font-extrabold text-ink">
          Confirmed Hiring <span className="text-brand">Network</span>
        </h2>
        <LogoStrip logos={confirmedPartners} />
      </Section>
    </div>
  );
};

export default PlacementsPage;
