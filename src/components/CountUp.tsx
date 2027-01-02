import { useEffect, useMemo, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

interface CountUpProps {
  value: string;
}

export default function CountUp({ value }: CountUpProps) {
  const { target, suffix } = useMemo(() => {
    const match = value.trim().match(/^(\d+)(.*)$/);
    if (!match) {
      return { target: 0, suffix: value };
    }
    return {
      target: Number.parseInt(match[1], 10),
      suffix: match[2],
    };
  }, [value]);

  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (prefersReduced || !inView || target === 0) return;

    const controls = animate(0, target, {
      duration: 0.8,
      ease: 'easeOut',
      onUpdate: (latest) => {
        setCount(Math.round(latest));
      },
    });

    return () => {
      controls.stop();
    };
  }, [inView, prefersReduced, target]);

  const shownText = prefersReduced ? value : `${count}${suffix}`;

  return (
    <span ref={ref} className="relative inline-block tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="invisible">
        {value}
      </span>
      <span aria-hidden="true" className="absolute inset-0 text-center">
        {shownText}
      </span>
    </span>
  );
}
