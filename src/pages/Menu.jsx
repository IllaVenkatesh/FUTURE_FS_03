import { menuItems } from '../data/siteData';

export default function Menu() {
  return (
    <div className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-gold">Curated Menu</p>
          <h1 className="mt-4 font-display text-4xl text-cream sm:text-5xl">A celebration of spice, texture, and coastal elegance.</h1>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {menuItems.map((item) => (
            <article key={item.name} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5">
              <img src={item.image} alt={item.name} className="h-56 w-full object-cover" />
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl text-cream">{item.name}</h3>
                    <p className="mt-2 text-sm leading-7 text-cream/70">{item.description}</p>
                  </div>
                  <span className="text-lg font-semibold text-gold">{item.price}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-[0.25em] text-cream/60">
                  <span className="rounded-full border border-gold/30 px-3 py-2">{item.category}</span>
                  <span className="rounded-full border border-gold/30 px-3 py-2">{item.type}</span>
                  <span className="rounded-full border border-gold/30 px-3 py-2">{item.badge}</span>
                  <span className="rounded-full border border-gold/30 px-3 py-2">{item.spicy}</span>
                </div>
                <p className="mt-4 text-sm text-cream/60">Calories: {item.calories}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
