import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HomeHero() {
  const prefersReduced = useReducedMotion();

  const scrollToRegistration = () => {
    const element = document.getElementById('registration-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="dots relative overflow-hidden px-5 pb-14 pt-8 text-center md:pb-20 md:pt-12">
      <div className="mx-auto max-w-6xl">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl">
          <img
            src="/images/team.jpg"
            alt="KG Training & Placements staff"
            className="h-[260px] w-full object-cover object-center sm:h-[380px] md:h-[460px]"
            onError={(e) => {
              const target = e.currentTarget;
              if (!target.dataset.fallback) {
                target.dataset.fallback = '1';
                target.src = '/Assests/Other%20events/KG%20office%20Bathinda.jpg';
              }
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
        </div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-8 max-w-4xl md:mt-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-soft px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand">
            <Sparkles className="h-3.5 w-3.5" />
            Live &amp; Online Job-Oriented Training
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl md:text-6xl">
            Learn to Earn.{' '}
            <span className="text-brand">Campus to Corporate.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 md:text-lg">
            Practical, mentor-led training in Banking, Digital Marketing + AI, Finance &amp; Accounting, and Stock Market — with free placement support.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              to="/courses"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-brand/25 transition-transform hover:-translate-y-0.5 hover:bg-brand/90 sm:w-auto"
            >
              Our Courses
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={scrollToRegistration}
              className="inline-flex w-full items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-3.5 text-base font-bold text-ink shadow-sm transition-colors hover:border-brand hover:text-brand sm:w-auto"
            >
              Free Demo Class
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
