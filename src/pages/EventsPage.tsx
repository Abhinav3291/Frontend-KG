import { useEffect } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { contact } from '../lib/content';
import { EVENTS } from '../data/events';
import { Reveal } from '../components/MotionPrimitives';

const EventsPage = () => {
  useEffect(() => {
    document.title = `Events & College Visits | ${contact.companyName}`;
  }, []);

  const eventsList = EVENTS.filter((e) => e.type === 'event');
  const collegeVisits = EVENTS.filter((e) => e.type === 'college-visit');

  return (
    <div className="bg-white">
      <section className="dots border-b border-slate-100 px-5 py-14 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <span className="inline-block rounded-full bg-soft px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand">
            Outreach &amp; Ceremonies
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink md:text-5xl">
            Events &amp; <span className="text-brand">College Visits</span>
          </h1>
          <p className="mt-4 text-base text-slate-600 md:text-lg">
            Campus sessions, internships, certificate ceremonies, and community events across Punjab.
          </p>
        </div>
      </section>

      {/* Events */}
      <section className="mx-auto max-w-7xl px-5 py-14">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand">
          <Calendar className="h-4 w-4" />
          Events &amp; Internships
        </div>
        <h2 className="mt-2 text-3xl font-extrabold text-ink">KG Events</h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {eventsList.map((ev) => (
            <Reveal key={ev.id}>
              <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl">
                <img
                  src={ev.photos[0]}
                  alt={ev.title}
                  loading="lazy"
                  className="h-52 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-brand">
                    <MapPin className="h-3.5 w-3.5" />
                    {ev.place}
                    {ev.date ? ` · ${ev.date}` : ''}
                  </div>
                  <h3 className="mt-2 text-lg font-extrabold text-ink">{ev.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{ev.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* College Visits */}
      <section className="bg-soft py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand">
            <MapPin className="h-4 w-4" />
            30+ Colleges Visited
          </div>
          <h2 className="mt-2 text-3xl font-extrabold text-ink">College Visits</h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {collegeVisits.map((visit) => (
              <Reveal key={visit.id}>
                <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl">
                  <img
                    src={visit.photos[0]}
                    alt={visit.title}
                    loading="lazy"
                    className="h-52 w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-brand">
                      <MapPin className="h-3.5 w-3.5" />
                      {visit.place}
                      {visit.date ? ` · ${visit.date}` : ''}
                    </div>
                    <h3 className="mt-2 text-lg font-extrabold text-ink">{visit.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{visit.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default EventsPage;
