import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/reservations', label: 'Reservations' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-gold/10 text-lg font-semibold text-gold">
            CS
          </div>
          <div>
            <p className="font-display text-lg text-cream">Coastal Spice</p>
            <p className="text-xs uppercase tracking-[0.35em] text-gold/80">Kakinada Dining</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className="text-sm text-cream/80 transition hover:text-gold">
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/reservations" className="hidden rounded-full border border-gold/60 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink md:inline-flex">
          Book a Table
        </Link>

        <button className="rounded-full border border-white/10 p-2 md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-ink/95 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className="text-sm text-cream/80">
                {link.label}
              </NavLink>
            ))}
            <Link to="/reservations" onClick={() => setOpen(false)} className="mt-2 inline-flex rounded-full bg-gold px-4 py-2 text-sm font-semibold text-ink">
              Reserve Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
