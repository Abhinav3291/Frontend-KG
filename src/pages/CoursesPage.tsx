import { useEffect } from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { contact } from '../lib/content';
import { OTHER_ASSETS } from '../lib/assets';
import CoursesGrid from '../components/CoursesGrid';
import { PageHeader } from '../components/PageHeader';
import { Section } from '../components/ui/section';

export default function CoursesPage() {
  useEffect(() => {
    document.title = `Courses | ${contact.companyName}`;
  }, []);

  return (
    <div className="bg-white">
      <PageHeader
        title={
          <>
            Our <span className="text-brand">Courses</span>
          </>
        }
        subtitle="Live online job-oriented training with practical projects and free placement support."
      >
        {OTHER_ASSETS.brochurePdf && (
          <div className="flex flex-wrap justify-center gap-2">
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
      </PageHeader>

      <Section firstAfterHeader className="bg-white">
        <CoursesGrid />
      </Section>
    </div>
  );
}
