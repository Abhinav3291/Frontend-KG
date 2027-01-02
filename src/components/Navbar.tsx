import { useEffect, useState } from 'react';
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
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > 24 : false
  );
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => {
        if (!prev && y > 24) return true;
        if (prev && y < 8) return false;
        return prev;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const transitionCls =
    'transition-[height,padding,font-size,background-color,box-shadow] duration-[250ms] ease-out motion-reduce:transition-none';

  const items = links.map(([label, to]) => (
    <NavLink
      key={to}
      to={to}
      end={to === '/'}
      onClick={() => setOpen(false)}
      className={({ isActive }) =>
        `whitespace-nowrap rounded-full font-semibold transition-[padding,font-size,color,background-color] duration-[250ms] ease-out motion-reduce:transition-none ${
          scrolled
            ? 'px-3 py-1.5 text-[13px] 2xl:px-[14px] 2xl:text-[14px]'
            : 'px-3.5 py-2 text-[14px] 2xl:px-[18px] 2xl:py-[10px] 2xl:text-[15px]'
        } ${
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
    <header
      className={`fixed left-0 top-0 z-50 w-full ${transitionCls} ${
        scrolled
          ? 'bg-white/[0.92] shadow-[0_4px_16px_rgba(11,13,18,0.08)] backdrop-blur-[12px]'
          : 'border-b border-slate-100 bg-white'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 ${transitionCls} ${
          scrolled ? 'h-[52px] md:h-[56px]' : 'h-[64px] md:h-[76px]'
        }`}
      >
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex min-w-0 flex-shrink-0 items-center gap-2 text-brand"
        >
          <img
            src={OTHER_ASSETS.logoRound}
            alt="KG Training & Placements Pvt. Ltd."
            className={`w-auto flex-shrink-0 object-contain ${transitionCls} ${
              scrolled ? 'h-[28px] md:h-[32px]' : 'h-[32px] md:h-[44px]'
            }`}
          />
          <span
            className={`whitespace-nowrap font-extrabold leading-none tracking-tight text-brand ${transitionCls} ${
              scrolled
                ? 'text-[12.5px] sm:text-[14px] md:text-[16px]'
                : 'text-[13px] sm:text-[15px] md:text-[18px]'
            }`}
          >
            KG Training &amp; Placements Pvt. Ltd.
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className={`hidden flex-shrink-0 items-center gap-0.5 rounded-full border border-slate-200 bg-soft/60 xl:flex ${transitionCls} ${
            scrolled ? 'p-[3px]' : 'p-[6px]'
          }`}
        >
          {items}
        </nav>

        <button
          type="button"
          onClick={handleDemoClick}
          className={`hidden flex-shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-brand px-5 text-sm font-bold text-white shadow-sm hover:bg-brand/90 xl:inline-flex ${transitionCls} ${
            scrolled ? 'h-[36px]' : 'h-[44px]'
          }`}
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
          className="absolute left-0 right-0 top-full flex flex-col gap-1 border-b border-t border-slate-100 bg-white px-4 pb-4 pt-2 shadow-lg sm:px-6 xl:hidden"
        >
          {items}
          <button
            type="button"
            onClick={handleDemoClick}
            className="mt-2 h-[44px] rounded-full bg-brand px-5 text-center text-sm font-bold text-white"
          >
            Free Demo Class
          </button>
        </nav>
      )}
    </header>
  );
}
