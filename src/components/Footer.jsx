import { ArrowRight, Instagram, Phone, MapPin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="font-display text-3xl text-gold">Coastal Spice</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-cream/70">
            A refined coastal dining experience in Kakinada, offering a luxurious blend of South Indian, seafood, Chinese, and North Indian flavours.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="tel:+919876543210" className="rounded-full border border-gold/40 px-4 py-2 text-sm text-gold">Call Us</a>
            <a href="https://wa.me/919876543210" className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-ink">WhatsApp</a>
          </div>
        </div>

        <div>
          <h3 className="font-accent text-sm uppercase tracking-[0.35em] text-gold">Visit</h3>
          <ul className="mt-4 space-y-3 text-sm text-cream/70">
            <li className="flex items-center gap-2"><MapPin size={16} className="text-gold" /> 14 Beach Road, Kakinada</li>
            <li className="flex items-center gap-2"><Phone size={16} className="text-gold" /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><Mail size={16} className="text-gold" /> dining@coastalspice.in</li>
          </ul>
        </div>

        <div>
          <h3 className="font-accent text-sm uppercase tracking-[0.35em] text-gold">Explore</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-cream/70">
            <Link to="/menu" className="flex items-center gap-2 transition hover:text-gold">Menu <ArrowRight size={16} /></Link>
            <Link to="/gallery" className="flex items-center gap-2 transition hover:text-gold">Gallery <ArrowRight size={16} /></Link>
            <a href="https://instagram.com" className="flex items-center gap-2 transition hover:text-gold"><Instagram size={16} /> Follow on Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
