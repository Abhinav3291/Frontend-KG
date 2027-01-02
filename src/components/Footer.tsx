import { Link } from 'react-router-dom';
import { Download, ExternalLink, Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { contact, courses, registrations, stats } from '../lib/content';
import { OTHER_ASSETS } from '../lib/assets';
import CountUp from './CountUp';

const Footer = () => {
  return (
    <>
      {/* Slim stats strip just above the footer */}
      <section aria-label="KG Training & Placements Highlights" className="border-t border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-brand/10 px-4 py-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center justify-center py-2 text-center sm:py-1">
              <span className="text-2xl font-extrabold tracking-tight text-brand sm:text-3xl">
                <CountUp value={stat.value} />
              </span>
              <span className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-ink/75">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-ink text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div>
              <Link to="/" className="flex items-center gap-3">
                <img
                  src={OTHER_ASSETS.logoRound}
                  alt={contact.companyName}
                  className="h-10 w-auto rounded-full bg-white p-0.5 object-contain"
                />
                <span className="text-base font-extrabold tracking-tight">
                  KG <span className="text-brand-light">Training &amp; Placements</span>
                </span>
              </Link>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Live online job-oriented training in Banking, Digital Marketing + AI, Finance &amp; Accounting, and Stock Market with free placement support.
              </p>

              {OTHER_ASSETS.brochurePdf && (
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={OTHER_ASSETS.brochurePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-white hover:text-ink"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    View brochure
                  </a>
                  <a
                    href={OTHER_ASSETS.brochurePdf}
                    download
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-brand/90"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                </div>
              )}

              <div className="mt-4 flex items-center gap-3">
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-full bg-white/10 p-2 text-slate-300 transition-colors hover:bg-brand hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="rounded-full bg-white/10 p-2 text-slate-300 transition-colors hover:bg-brand hover:text-white"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={contact.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="rounded-full bg-white/10 p-2 text-slate-300 transition-colors hover:bg-brand hover:text-white"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="rounded-full bg-white/10 p-2 text-slate-300 transition-colors hover:bg-brand hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Menu */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Menu</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li><Link to="/" className="transition-colors hover:text-brand-light">Home</Link></li>
                <li><Link to="/about" className="transition-colors hover:text-brand-light">About</Link></li>
                <li><Link to="/courses" className="transition-colors hover:text-brand-light">Courses</Link></li>
                <li><Link to="/placements" className="transition-colors hover:text-brand-light">Placements</Link></li>
                <li><Link to="/gallery" className="transition-colors hover:text-brand-light">Gallery</Link></li>
                <li><Link to="/events" className="transition-colors hover:text-brand-light">Events</Link></li>
                <li><Link to="/why-kg" className="transition-colors hover:text-brand-light">Why KG</Link></li>
                <li><Link to="/contact" className="transition-colors hover:text-brand-light">Contact</Link></li>
              </ul>
            </div>

            {/* Courses */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Courses</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                {courses.map((course) => (
                  <li key={course.slug}>
                    <Link
                      to={`/courses/${course.slug}`}
                      className="transition-colors hover:text-brand-light"
                    >
                      {course.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
              <div className="mt-3 space-y-3 text-sm text-slate-400">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-light" />
                  <span>{contact.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 flex-shrink-0 text-brand-light" />
                  <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="hover:text-white">
                    {contact.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 flex-shrink-0 text-brand-light" />
                  <a href={`mailto:${contact.email}`} className="break-all hover:text-white">
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {registrations.map((reg) => (
                  <span
                    key={reg.title}
                    className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300"
                  >
                    {reg.title}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-5 text-center text-sm text-slate-400">
            &copy; {new Date().getFullYear()} {contact.companyName}. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
