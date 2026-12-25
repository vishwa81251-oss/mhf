import { useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/gallery';
import { SectionHeading } from './SectionHeading';
import { Lightbox } from './Lightbox';

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems: GalleryItem[] =
    activeFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const handleOpen = (idx: number) => setLightboxIndex(idx);
  const handleClose = () => setLightboxIndex(null);
  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + visibleItems.length) % visibleItems.length);
  };
  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % visibleItems.length);
  };

  return (
    <section id="gallery" className="bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Gallery"
          title="Textures & Traditions"
          subtitle="A glimpse into our Ikkat fabrics, dupattas, stoles, and traditional handloom weaving."
        />

        {/* Quiet filter tabs */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          role="tablist"
          aria-label="Gallery filter"
        >
          {GALLERY_FILTERS.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveFilter(f.id);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-5 py-2 font-sans text-xs font-medium tracking-wide transition-all ${
                  isActive
                    ? 'bg-burgundy text-ivory'
                    : 'border border-maroon/20 text-charcoal/80 hover:border-gold hover:text-maroon'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Editorial CSS masonry */}
        <div className="mt-12 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3 xl:columns-4">
          {visibleItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min((idx % 4) * 0.05, 0.2) }}
              onClick={() => handleOpen(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-sm bg-cream text-left"
              aria-label={`Open ${item.title} in lightbox`}
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-burgundy/80 via-burgundy/10 to-transparent p-4 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-ivory/90 text-burgundy">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <p className="font-sans text-[10px] tracking-[0.2em] text-gold-soft uppercase">
                  {item.categoryLabel}
                </p>
                <p className="font-serif text-lg font-medium text-ivory">{item.title}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <Lightbox
        items={visibleItems}
        currentIndex={lightboxIndex}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
