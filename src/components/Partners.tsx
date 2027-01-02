import { confirmedPartners } from '../lib/content';
import { LogoStrip, Reveal } from './MotionPrimitives';

const Partners = () => {
  return (
    <section className="border-y border-slate-100 bg-white py-6 md:py-8">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <p className="text-center text-xs font-bold uppercase tracking-widest text-brand">
            Confirmed Hiring Partners
          </p>
          <h2 className="mt-2 text-center text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            Our Alumni Placed in <span className="text-brand">Top Organizations</span>
          </h2>
        </Reveal>

        <div className="mt-6">
          <LogoStrip logos={confirmedPartners} />
        </div>
      </div>
    </section>
  );
};

export default Partners;
