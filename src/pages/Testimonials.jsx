import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { testimonials } from '../data/siteData';

export default function Testimonials() {
  return (
    <div className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-gold">Testimonials</p>
          <h1 className="mt-4 font-display text-4xl text-cream sm:text-5xl">Guests return for the grace, flavor, and service.</h1>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {testimonials.map((item, index) => (
            <motion.div key={item.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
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
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
