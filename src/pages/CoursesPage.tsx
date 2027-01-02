import { useEffect } from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { contact } from '../lib/content';
import { OTHER_ASSETS } from '../lib/assets';
import CoursesGrid from '../components/CoursesGrid';

export default function CoursesPage() {
  useEffect(() => {
    document.title = `Courses | ${contact.companyName}`;
  }, []);

  return (
    <div className="bg-white">
      <section className="dots border-b border-slate-100 px-4 pb-4 pt-4 text-center sm:px-6 md:pb-5 md:pt-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-ink md:text-[36px]">
            Our <span className="text-brand">Courses</span>
          </h1>
          <p className="mt-1 truncate text-sm text-slate-600 md:text-base">
            Live online job-oriented training with practical projects and free placement support.
          </p>
          {OTHER_ASSETS.brochurePdf && (
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <a
                href={OTHER_ASSETS.brochurePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-white px-4 py-2 text-xs font-bold text-brand hover:bg-soft sm:text-sm"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                View brochure
              </a>
              <a
                href={OTHER_ASSETS.brochurePdf}
                download
                className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-bold text-white hover:bg-brand/90 sm:text-sm"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </a>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
        <CoursesGrid />
      </section>
    </div>
  );
}
