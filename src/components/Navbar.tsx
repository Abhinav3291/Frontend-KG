import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { OTHER_ASSETS } from '../lib/assets';

const links: [string, string][] = [
  ['Home', '/'],
  ['About', '/about'],
  ['Courses', '/courses'],
  ['Placements', '/placements'],
  ['Gallery', '/gallery'],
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
        `whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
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
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex min-w-0 items-center gap-2.5 text-brand"
        >
          <img
            src={OTHER_ASSETS.logoRound}
            alt="KG Training & Placements Pvt. Ltd."
            className="h-9 w-auto flex-shrink-0 object-contain sm:h-10"
          />
          <span className="text-sm font-extrabold leading-tight tracking-tight text-brand sm:text-base">
            KG Training &amp; Placements Pvt. Ltd.
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden flex-shrink-0 items-center gap-0.5 rounded-full border border-slate-200 bg-soft/60 p-1 xl:flex"
        >
          {items}
        </nav>

        <button
          type="button"
          onClick={handleDemoClick}
          className="hidden flex-shrink-0 whitespace-nowrap rounded-full bg-brand px-4 py-2 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-brand/90 xl:block"
        >
          Free Demo Class
        </button>

        <button
          type="button"
          className="flex-shrink-0 rounded-full border border-slate-200 p-2 text-ink xl:hidden"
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
          className="flex flex-col gap-1 border-t border-slate-100 bg-white px-4 pb-4 pt-2 sm:px-6 xl:hidden"
        >
          {items}
          <button
            type="button"
            onClick={handleDemoClick}
            className="mt-2 rounded-full bg-brand px-5 py-2.5 text-center text-sm font-bold text-white"
          >
            Free Demo Class
          </button>
        </nav>
      )}
    </header>
  );
}
