import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type Product,
  type ProductCategoryId,
} from '../data/products';
import { getProductWhatsAppUrl } from '../data/company';
import { SectionHeading } from './SectionHeading';

interface ProductsSectionProps {
  activeCategory: ProductCategoryId;
  onCategoryChange: (category: ProductCategoryId) => void;
  onSelectProduct: (product: Product) => void;
}

export function ProductsSection({
  activeCategory,
  onCategoryChange,
  onSelectProduct,
}: ProductsSectionProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="bg-cream/65 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Complete Catalogue"
          title="Explore Every Ikkat Variety"
          subtitle="Select a category or tap any piece to view larger photographs and send a direct WhatsApp enquiry."
        />

        {/* Relaxed category filter pills */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          role="tablist"
          aria-label="Product categories"
        >
          {PRODUCT_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(cat.id)}
                className={`rounded-full px-5 py-2.5 font-sans text-xs font-medium tracking-wide transition-all duration-300 sm:text-[13px] ${
                  isActive
                    ? 'bg-maroon text-ivory shadow-sm'
                    : 'border border-maroon/20 bg-ivory text-charcoal/85 hover:border-gold hover:text-maroon'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Clean product grid */}
        <motion.div
          layout={mounted}
          className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.03, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-md border border-gold/20 bg-ivory transition-all duration-400 hover:-translate-y-1.5 hover:border-gold/75 hover:shadow-[0_18px_36px_-18px_rgba(72,18,31,0.26)]"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="relative block aspect-[4/5] w-full overflow-hidden bg-cream text-left"
                  aria-label={`View details for ${product.name}`}
                >
                  <img
                    src={product.images[0].src}
                    alt={product.images[0].alt}
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08] ${
                      product.imagePosition ?? 'object-center'
                    }`}
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-burgundy/0 transition-colors duration-400 group-hover:bg-burgundy/20" />
                  <span className="pointer-events-none absolute right-4 bottom-4 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-ivory/95 px-4 py-2 font-sans text-xs font-medium text-burgundy opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span>View Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="font-sans text-[11px] font-medium tracking-[0.18em] text-maroon/70 uppercase">
                    {product.categoryLabel}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-burgundy">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left transition-colors hover:text-maroon"
                    >
                      {product.name}
                    </button>
                  </h3>
                  <p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-ink-muted">
                    {product.shortDescription}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-gold/25 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex items-center gap-1 font-sans text-xs font-semibold tracking-wide text-maroon hover:text-burgundy"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <a
                      href={getProductWhatsAppUrl(product.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/45 bg-[#25D366]/8 px-3.5 py-1.5 font-sans text-xs font-medium text-[#157F3D] transition-colors hover:bg-[#25D366] hover:text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Enquire</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
