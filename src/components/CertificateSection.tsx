import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BadgeCheck,
  Download,
  QrCode,
  ShieldCheck,
  X,
  ZoomIn,
} from 'lucide-react';
import { downloads } from '../lib/content';

const CERTIFICATE_IMAGE = '/Assests/Other/Student%20certificate%20sample.jpg';

const CERTIFICATE_POINTS = [
  { icon: Award, text: 'Issued on completion of courses and internships' },
  { icon: ShieldCheck, text: 'ISO 9001:2015 certified company' },
  { icon: QrCode, text: 'Verifiable by certificate ID' },
];

export default function CertificateSection() {
  const [availablePdfs, setAvailablePdfs] = useState<string[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      downloads.map(async (item) => {
        try {
          const res = await fetch(item.path, { method: 'HEAD' });
          const contentType = res.headers.get('content-type') || '';
          return res.ok && contentType.includes('pdf') ? item.path : null;
        } catch {
          return null;
        }
      })
    ).then((results) => {
      if (cancelled) return;
      setAvailablePdfs(
        results.filter((p): p is NonNullable<typeof p> => Boolean(p))
      );
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const visibleDownloads = downloads.filter((d) =>
    availablePdfs.includes(d.path)
  );

  return (
    <section className="bg-white py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[55%_1fr] lg:gap-12">
          {/* Heading (mobile: 1st, desktop: right top) */}
          <div className="lg:col-start-2 lg:row-start-1 lg:self-end">
            <h2 className="text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
              Earn a certificate <span className="text-brand">you can show</span>
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Certificates for courses and internships.
            </p>
          </div>

          {/* Certificate Image (mobile: 2nd, desktop: left spanning both rows) */}
          <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              aria-label="Enlarge sample certificate"
              className="group relative block w-full overflow-hidden rounded-3xl border border-slate-200 bg-soft shadow-xl transition-transform hover:-translate-y-0.5"
            >
              <img
                src={CERTIFICATE_IMAGE}
                alt="KG Training & Placements sample internship certificate"
                loading="lazy"
                className="h-auto w-full object-contain"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition-colors group-hover:bg-brand">
                <ZoomIn className="h-3.5 w-3.5" />
                Click to enlarge
              </span>
            </button>
          </div>

          {/* Points & Buttons (mobile: 3rd & 4th, desktop: right bottom) */}
          <div className="space-y-6 lg:col-start-2 lg:row-start-2 lg:self-start">
            <ul className="space-y-3.5">
              {CERTIFICATE_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <li key={point.text} className="flex items-center gap-3">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-soft text-brand">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold text-ink sm:text-base">
                      {point.text}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="space-y-3 pt-1">
              <Link
                to="/verify"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-brand/90 sm:w-auto"
              >
                <BadgeCheck className="h-4 w-4" />
                Verify certificate
              </Link>

              {visibleDownloads.length > 0 && (
                <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                  {visibleDownloads.map((item) => (
                    <a
                      key={item.path}
                      href={item.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-brand bg-white px-4 py-3 text-sm font-bold text-brand transition-colors hover:bg-brand hover:text-white"
                    >
                      <Download className="h-4 w-4" />
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sample certificate preview"
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-3xl bg-white p-2 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close certificate preview"
              className="absolute right-4 top-4 z-10 rounded-full bg-ink/85 p-2 text-white transition-colors hover:bg-brand"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={CERTIFICATE_IMAGE}
              alt="KG Training & Placements sample internship certificate"
              className="max-h-[85vh] w-auto rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
