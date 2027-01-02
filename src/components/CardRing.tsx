import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAnimationFrame, useReducedMotion } from 'framer-motion';
import { ArrowRight, Clock, GraduationCap, MoveHorizontal } from 'lucide-react';
import { courses } from '../lib/content';

export default function CardRing() {
  const ring = useRef<HTMLDivElement>(null);
  const angle = useRef(0);
  const lastX = useRef<number | null>(null);
  const still = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (lastX.current === null && !still) {
      angle.current += delta * 0.008;
    }
    if (ring.current) {
      ring.current.style.transform = `translateZ(-240px) rotateY(${angle.current}deg)`;
    }
  });

  const stop = () => {
    lastX.current = null;
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
        <MoveHorizontal className="h-4 w-4 text-brand" />
        Drag to spin
      </div>

      <div
        className="grid h-80 cursor-grab touch-pan-y select-none place-items-center overflow-hidden [perspective:1200px] sm:h-96"
        onPointerDown={(e) => {
          lastX.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (lastX.current === null) return;
          angle.current += (e.clientX - lastX.current) * 0.35;
          lastX.current = e.clientX;
        }}
        onPointerUp={stop}
        onPointerCancel={stop}
      >
        <div ref={ring} className="relative h-64 w-52 [transform-style:preserve-3d] sm:h-72 sm:w-56">
          {courses.map((c, i) => (
            <div
              key={c.slug}
              style={{
                transform: `rotateY(${i * (360 / courses.length)}deg) translateZ(240px)`,
              }}
              className={`absolute inset-0 flex flex-col justify-between rounded-3xl p-6 text-white shadow-xl [backface-visibility:hidden] ${
                i % 2 ? 'bg-ink' : 'bg-brand'
              }`}
            >
              <span className="inline-block w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                {c.duration ?? c.mode}
              </span>
              <div>
                <h3 className="text-xl font-extrabold leading-snug sm:text-2xl">{c.name}</h3>
                <p className="mt-2 text-xs text-white/80">{c.eligibility}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Accessible, clickable course cards for keyboard and mobile users */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {courses.map((course, idx) => (
          <Link
            key={course.slug}
            to={`/courses/${course.slug}`}
            className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    idx % 2 === 0 ? 'bg-soft text-brand' : 'bg-slate-100 text-ink'
                  }`}
                >
                  {course.mode}
                </span>
                {course.duration && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    {course.duration}
                  </span>
                )}
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-ink transition-colors group-hover:text-brand">
                {course.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{course.summary}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-brand">
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <GraduationCap className="h-4 w-4 text-brand" />
                {course.eligibility}
              </span>
              <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                Syllabus
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
