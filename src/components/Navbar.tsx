import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { contact } from '../lib/content';

const links: [string, string][] = [
  ['Home', '/'],
  ['About', '/about'],
  ['Courses', '/courses'],
  ['Placements', '/placements'],
  ['Events', '/events'],
  ['Why KG', '/why-kg'],
  ['Contact', '/contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleDemoClick = () => {
    setOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById('registration-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/contact');
  };

  const items = links.map(([label, to]) => (
    <NavLink
      key={to}
      to={to}
      end={to === '/'}
      onClick={() => setOpen(false)}
      className={({ isActive }) =>
        `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
          isActive
            ? 'bg-brand text-white shadow-sm'
            : 'text-slate-600 hover:text-brand'
        }`
      }
    >
      {label}
    </NavLink>
  ));

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-ink sm:text-xl"
        >
          <img
            src="/Assests/Other/KG%20logo%20-%20round%2C%20no%20background.png"
            alt={contact.companyName}
            className="h-10 w-10 rounded-full object-contain"
          />
          <span>
            KG <span className="text-brand">Training &amp; Placements</span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-slate-200 bg-slate-50/80 p-1 xl:flex"
        >
          {items}
        </nav>

        <button
          type="button"
          onClick={handleDemoClick}
          className="hidden rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-brand/90 xl:block"
        >
          Free Demo Class
        </button>

        <button
          type="button"
          className="rounded-full border border-slate-200 p-2 text-ink xl:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col gap-1 border-t border-slate-100 bg-white px-5 pb-5 pt-3 xl:hidden"
        >
          {items}
          <button
            type="button"
            onClick={handleDemoClick}
            className="mt-2 rounded-full bg-brand px-5 py-3 text-center text-sm font-bold text-white"
          >
            Free Demo Class
          </button>
        </nav>
      )}
    </header>
  );
}
