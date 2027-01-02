import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import type { PartnerLogo } from '../lib/content';

export function Reveal({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function LogoStrip({ logos }: { logos: PartnerLogo[] }) {
  return (
    <div className="overflow-hidden py-6">
      <div className="flex w-max items-center motion-safe:animate-marquee hover:[animation-play-state:paused]">
        {[...logos, ...logos].map((l, i) => (
          <div
            key={`${l.name}-${i}`}
            className="mr-12 flex h-16 w-36 flex-shrink-0 items-center justify-center rounded-2xl border border-slate-100 bg-white px-4 py-2 shadow-sm"
          >
            <img
              src={l.src}
              alt={l.name}
              loading="lazy"
              className="max-h-10 w-auto object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
