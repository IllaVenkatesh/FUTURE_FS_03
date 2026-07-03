import { motion } from 'framer-motion';
import { galleryImages } from '../data/siteData';

export default function Gallery() {
  return (
    <div className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-gold">Gallery</p>
          <h1 className="mt-4 font-display text-4xl text-cream sm:text-5xl">Moments of warmth, texture, and atmosphere.</h1>
        </div>

        <div className="mt-12 columns-1 gap-4 md:columns-2 lg:columns-3">
          {galleryImages.map((image, index) => (
            <motion.img
              key={image}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              src={image}
              alt={`Gallery view ${index + 1}`}
              className="mb-4 w-full rounded-[1.25rem] object-cover shadow-glow"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
