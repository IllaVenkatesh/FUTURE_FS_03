import { motion } from 'framer-motion';
import { ArrowRight, Clock3, Sparkles, Star, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { menuItems, testimonials } from '../data/siteData';

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-sm text-gold">
              <Sparkles size={16} /> Coastal cuisine, elevated with calm luxury
            </div>
            <h1 className="mt-6 font-display text-4xl leading-tight text-cream sm:text-5xl lg:text-7xl">
              Where the coast meets refined dining.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-cream/70">
              Discover fragrant curries, fresh seafood, and elegant family dining experiences in the heart of Kakinada.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/reservations" className="rounded-full bg-gold px-6 py-3 font-semibold text-ink transition hover:scale-[1.02]">
                Book a Table
              </Link>
              <Link to="/menu" className="rounded-full border border-white/15 px-6 py-3 font-semibold text-cream transition hover:border-gold hover:text-gold">
                Explore Menu
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 text-sm text-cream/70">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"><span className="block text-2xl font-semibold text-gold">4.9★</span>Guest Rating</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"><span className="block text-2xl font-semibold text-gold">12+</span>Years Crafting</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-gold/20 via-transparent to-orange-400/10 blur-3xl" />
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80" alt="Luxury dining room at Coastal Spice" className="h-[500px] w-full rounded-[2rem] object-cover shadow-glow" />
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ['Chef Special', 'Pepper Crab Ravioli with citrus herb butter'],
            ['Today’s Special', 'Seafood platter served with saffron rice'],
            ['Opening Hours', 'Daily 8:00 AM – 11:00 PM'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.35em] text-gold">{title}</p>
              <p className="mt-3 text-lg text-cream/80">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-gold">Signature Menu</p>
            <h2 className="mt-2 font-display text-3xl text-cream sm:text-4xl">Crafted dishes with coastal soul.</h2>
          </div>
          <Link to="/menu" className="hidden text-sm font-semibold text-gold md:block">View Full Menu →</Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {menuItems.slice(0, 2).map((item) => (
            <motion.article key={item.name} whileHover={{ y: -6, scale: 1.01 }} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5">
              <img src={item.image} alt={item.name} className="h-56 w-full object-cover" />
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl text-cream">{item.name}</h3>
                  <span className="text-lg font-semibold text-gold">{item.price}</span>
                </div>
                <p className="mt-3 text-sm leading-7 text-cream/70">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-[0.25em] text-cream/60">
                  <span className="rounded-full border border-gold/30 px-3 py-2">{item.type}</span>
                  <span className="rounded-full border border-gold/30 px-3 py-2">{item.badge}</span>
                  <span className="rounded-full border border-gold/30 px-3 py-2">{item.spicy}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-gold/20 bg-gradient-to-br from-gold/10 to-white/5 p-8 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-gold">Our Story</p>
              <h2 className="mt-3 font-display text-3xl text-cream sm:text-4xl">A dining experience rooted in hospitality and craft.</h2>
              <p className="mt-4 max-w-lg text-lg leading-8 text-cream/70">
                Coastal Spice began as a family-inspired dining room where every meal is served with warmth, precision, and a touch of grandeur.
              </p>
              <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold">Learn More <ArrowRight size={16} /></Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ['20+', 'Signature Dishes'],
                ['100%', 'Fresh Seafood'],
                ['4.9/5', 'Guest Reviews'],
                ['24/7', 'Reservation Support'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-[1.25rem] border border-white/10 bg-ink/70 p-5">
                  <p className="text-3xl font-semibold text-gold">{value}</p>
                  <p className="mt-2 text-sm text-cream/70">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-gold">Testimonials</p>
            <h2 className="mt-2 font-display text-3xl text-cream sm:text-4xl">Loved by guests, remembered for the experience.</h2>
          </div>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {testimonials.map((item) => (
            <div key={item.name} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
              <div className="flex items-center gap-3">
                <img src={item.image} alt={item.name} className="h-14 w-14 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-cream">{item.name}</p>
                  <p className="text-sm text-cream/60">{item.role}</p>
                </div>
              </div>
              <div className="mt-4 flex gap-1 text-gold">
                {Array.from({ length: item.rating }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="mt-4 text-lg leading-8 text-cream/70">“{item.quote}”</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
