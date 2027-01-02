import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function HomeHero() {
  const prefersReduced = useReducedMotion();

  const scrollToRegistration = () => {
    const element = document.getElementById('registration-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="relative min-h-[480px] w-full sm:min-h-[520px] md:min-h-[560px]">
        <img
          src="/Assests/Other%20events/KG%20office%20Bathinda.jpg"
          alt="KG Training & Placements team at Bathinda office"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/55 to-ink/30"
        />

        <div className="relative z-10 mx-auto flex min-h-[480px] max-w-7xl flex-col justify-end px-4 py-12 sm:min-h-[520px] sm:px-6 md:min-h-[560px] md:py-[72px] lg:px-8">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              Learn to Earn.{' '}
              <span className="text-brand-light">Campus to Corporate.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-white/90 md:text-lg">
              Live online training in Banking, Digital Marketing + AI, Finance &amp; Accounting, and Stock Market with placement support.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link
                to="/courses"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-brand/90 sm:text-base"
              >
                Our Courses
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={scrollToRegistration}
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-ink sm:text-base"
              >
                Free Demo Class
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
