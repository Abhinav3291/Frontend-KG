import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { contact, courses, registrations } from '../lib/content';

const Footer = () => {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/Assests/Other/KG%20logo%20-%20round%2C%20no%20background.png"
                alt={contact.companyName}
                className="h-11 w-11 rounded-full bg-white p-0.5 object-contain"
              />
              <span className="text-lg font-extrabold tracking-tight">
                KG <span className="text-brand-light">Training &amp; Placements</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Live online job-oriented training in Banking, Digital Marketing + AI, Finance &amp; Accounting, and Stock Market with free placement support.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-full bg-white/10 p-2.5 text-slate-300 transition-colors hover:bg-brand hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="rounded-full bg-white/10 p-2.5 text-slate-300 transition-colors hover:bg-brand hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="rounded-full bg-white/10 p-2.5 text-slate-300 transition-colors hover:bg-brand hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="rounded-full bg-white/10 p-2.5 text-slate-300 transition-colors hover:bg-brand hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h3 className="text-base font-bold uppercase tracking-wider text-white">Menu</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-brand-light transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-brand-light transition-colors">About</Link></li>
              <li><Link to="/courses" className="hover:text-brand-light transition-colors">Courses</Link></li>
              <li><Link to="/placements" className="hover:text-brand-light transition-colors">Placements</Link></li>
              <li><Link to="/events" className="hover:text-brand-light transition-colors">Events</Link></li>
              <li><Link to="/why-kg" className="hover:text-brand-light transition-colors">Why KG</Link></li>
              <li><Link to="/contact" className="hover:text-brand-light transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-base font-bold uppercase tracking-wider text-white">Courses</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {courses.map((course) => (
                <li key={course.slug}>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="hover:text-brand-light transition-colors"
                  >
                    {course.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-bold uppercase tracking-wider text-white">Contact</h3>
            <div className="mt-4 space-y-3.5 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-light" />
                <span>{contact.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-brand-light" />
                <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="hover:text-white">
                  {contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-brand-light" />
                <a href={`mailto:${contact.email}`} className="break-all hover:text-white">
                  {contact.email}
                </a>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {registrations.map((reg) => (
                <span
                  key={reg.title}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
                >
                  {reg.title}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-slate-400">
          &copy; {new Date().getFullYear()} {contact.companyName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
