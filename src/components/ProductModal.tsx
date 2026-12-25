import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MessageCircle, X } from 'lucide-react';
import type { Product } from '../data/products';
import { COMPANY, getMailtoUrl, getProductWhatsAppUrl } from '../data/company';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  useEffect(() => {
    setSelectedImageIdx(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  const activeImage = product ? product.images[selectedImageIdx] ?? product.images[0] : null;

  return (
    <AnimatePresence>
      {product && activeImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-burgundy/70 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-sm bg-ivory shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="sticky top-4 right-4 z-10 float-right mr-4 mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-maroon/20 bg-ivory/95 text-burgundy shadow-sm transition-colors hover:bg-cream"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="clear-none grid md:grid-cols-12">
              {/* Image gallery */}
              <div className="bg-cream p-5 sm:p-7 md:col-span-6">
                <div className="overflow-hidden rounded-sm bg-ivory">
                  <img
                    src={activeImage.src}
                    alt={activeImage.alt}
                    className={`aspect-[4/5] w-full object-cover ${
                      product.imagePosition ?? 'object-center'
                    }`}
                  />
                </div>

                {product.images.length > 1 && (
                  <div className="mt-4 flex gap-3">
                    {product.images.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setSelectedImageIdx(idx)}
                        className={`overflow-hidden rounded-sm border-2 transition-all ${
                          idx === selectedImageIdx
                            ? 'border-gold shadow-sm'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                        aria-label={`View photo ${idx + 1} of ${product.name}`}
                      >
                        <img
                          src={img.src}
                          alt=""
                          className="h-16 w-16 object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Verified product info */}
              <div className="flex flex-col justify-between p-6 sm:p-9 md:col-span-6">
                <div>
                  <p className="font-sans text-[11px] font-medium tracking-[0.22em] text-maroon/80 uppercase">
                    {product.categoryLabel}
                  </p>
                  <h2
                    id="product-modal-title"
                    className="mt-2 font-serif text-3xl font-semibold text-burgundy sm:text-4xl"
                  >
                    {product.name}
                  </h2>

                  <div className="my-5 h-px w-14 bg-gold/75" aria-hidden="true" />

                  <p className="font-sans text-[15px] leading-7 text-ink-muted">
                    {product.overview}
                  </p>

                  <div className="mt-7 border-t border-gold/25 pt-5">
                    <h3 className="font-serif text-xl font-semibold text-burgundy">
                      Manufacturing &amp; Enquiry
                    </h3>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">
                      {product.manufacturingNote}
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-3 border-t border-gold/25 pt-6">
                  <a
                    href={getProductWhatsAppUrl(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-sans text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1FB859] hover:shadow-md"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                  <a
                    href={getMailtoUrl(
                      `Product Enquiry: ${product.name}`,
                      `Hello ${COMPANY.name},\n\nI would like to know more about your ${product.name}.\n\nThank you.`
                    )}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-maroon/30 px-6 py-3 font-sans text-sm font-medium text-maroon transition-colors hover:border-maroon hover:bg-maroon hover:text-ivory"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Enquire via Email</span>
                  </a>
                  <p className="pt-1 text-center font-sans text-xs text-ink-muted">
                    Direct manufacturer enquiry · {COMPANY.whatsappDisplay}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
