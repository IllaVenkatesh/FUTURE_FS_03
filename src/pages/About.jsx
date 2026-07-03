import { motion } from 'framer-motion';
import { Award, Compass, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <div className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-gold">About Coastal Spice</p>
          <h1 className="mt-4 font-display text-4xl text-cream sm:text-5xl">A legacy of elegant coastal hospitality.</h1>
          <p className="mt-6 text-lg leading-8 text-cream/70">
            Coastal Spice Restaurant brings together the warmth of authentic Indian family dining and the precision of contemporary luxury hospitality. Our kitchen is guided by fresh seafood, fragrant spice blends, and a deep commitment to guest comfort.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <img src="https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1000&q=80" alt="Head chef at Coastal Spice" className="h-[440px] w-full rounded-[2rem] object-cover" />
          <div className="space-y-6">
            {[
              ['Our Mission', 'To deliver refined, memorable dining experiences that celebrate local ingredients and cultural depth.'],
              ['Our Vision', 'To become Kakinada’s most trusted destination for premium family dining and coastal gastronomy.'],
              ['Our Values', 'Warmth, cleanliness, consistency, and genuine hospitality guide everything we serve.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                <h3 className="font-display text-2xl text-cream">{title}</h3>
                <p className="mt-3 text-base leading-7 text-cream/70">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            { icon: <Award />, title: 'Awarded Service', text: 'Recognized for hospitality excellence and gourmet presentation.' },
            { icon: <Compass />, title: 'Local Roots', text: 'Inspired by the coast, the market, and the stories of Kakinada.' },
            { icon: <ShieldCheck />, title: 'Trusted Dining', text: 'Families return for our consistency, comfort, and polished experience.' },
          ].map((item) => (
            <div key={item.title} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
              <div className="text-gold">{item.icon}</div>
              <h3 className="mt-4 font-display text-2xl text-cream">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-cream/70">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
