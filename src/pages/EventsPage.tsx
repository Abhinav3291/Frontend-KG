import { useEffect } from 'react';
import { MapPin } from 'lucide-react';
import { contact } from '../lib/content';
import { EVENTS } from '../data/events';
import { Reveal } from '../components/MotionPrimitives';
import { PageHeader } from '../components/PageHeader';
import { Section } from '../components/ui/section';

const EventsPage = () => {
  useEffect(() => {
    document.title = `Events & College Visits | ${contact.companyName}`;
  }, []);

  const eventsList = EVENTS.filter((e) => e.type === 'event');
  const collegeVisits = EVENTS.filter((e) => e.type === 'college-visit');

  return (
    <div className="bg-white">
      <PageHeader
        title={
          <>
            Events &amp; <span className="text-brand">College Visits</span>
          </>
        }
        subtitle="Campus sessions, internships, certificate ceremonies, and community events across Punjab."
      />

      {/* Events (no repeated heading) */}
      <Section firstAfterHeader className="bg-white">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {eventsList.map((ev) => (
            <Reveal key={ev.id}>
              <div className="flex h-full flex-col overflow-hidden rounded-[20px] border border-brand/15 bg-white shadow-sm">
                <img
                  src={ev.photos[0]}
                  alt={ev.title}
                  loading="lazy"
                  className="h-48 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-brand">
                    <MapPin className="h-3.5 w-3.5" />
                    {ev.place}
                    {ev.date ? ` · ${ev.date}` : ''}
                  </div>
                  <h2 className="mt-2 text-lg font-extrabold text-ink">{ev.title}</h2>
                  <p className="mt-1.5 text-sm text-slate-600">{ev.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* College Visits */}
      <Section className="bg-white">
        <h2 className="mb-4 text-2xl font-extrabold text-ink md:text-3xl">
          College <span className="text-brand">Visits</span>
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {collegeVisits.map((visit) => (
            <Reveal key={visit.id}>
              <div className="flex h-full flex-col overflow-hidden rounded-[20px] border border-brand/15 bg-white shadow-sm">
                <img
                  src={visit.photos[0]}
                  alt={visit.title}
                  loading="lazy"
                  className="h-48 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-brand">
                    <MapPin className="h-3.5 w-3.5" />
                    {visit.place}
                    {visit.date ? ` · ${visit.date}` : ''}
                  </div>
                  <h3 className="mt-2 text-lg font-extrabold text-ink">{visit.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{visit.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default EventsPage;
