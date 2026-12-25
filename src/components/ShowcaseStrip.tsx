import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import imgFabricThumb from '../../assets/web/product-double-ikkat.webp';
import imgDupattaThumb from '../../assets/web/product-silk-ikkat-dupatta.webp';
import imgStoleThumb from '../../assets/web/product-sico-ikkat-stole.webp';
import imgYarn from '../../assets/web/heritage-09-spinning-bobbin.webp';
import imgTieDye from '../../assets/web/heritage-04-dyed-yarn-skeins.webp';
import imgWeaving from '../../assets/web/heritage-05-artisan-weaving.webp';
import imgFinishing from '../../assets/web/heritage-03-loom-preparation.webp';
import imgFinished from '../../assets/web/product-cotton-ikkat-roll.webp';
import type { ProductCategoryId } from '../data/products';

interface ShowcaseStripProps {
  onExploreCategory: (category: ProductCategoryId) => void;
}

const COLLECTION_CARDS: {
  title: string;
  image: string;
  alt: string;
  category: ProductCategoryId;
}[] = [
  {
    title: 'Cotton & Special Ikkat Fabrics',
    image: imgFabricThumb,
    alt: 'Cotton and Special Ikkat Fabrics',
    category: 'cotton-fabrics',
  },
  {
    title: 'Ikkat Dupattas',
    image: imgDupattaThumb,
    alt: 'Handloom Ikkat Dupattas',
    category: 'dupattas',
  },
  {
    title: 'Ikkat Stoles',
    image: imgStoleThumb,
    alt: 'Handloom Ikkat Stoles',
    category: 'stoles',
  },
];

const MINI_PROCESS = [
  { label: 'Yarn\nPreparation', image: imgYarn },
  { label: 'Tie &\nDye', image: imgTieDye },
  { label: 'Weaving', image: imgWeaving },
  { label: 'Finishing', image: imgFinishing },
  { label: 'Finished\nProducts', image: imgFinished },
];

export function ShowcaseStrip({ onExploreCategory }: ShowcaseStripProps) {
  const goToCategory = (category: ProductCategoryId) => {
    onExploreCategory(category);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-ivory py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Our Ikkat Collections (3 horizontal rounded cards) */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="text-center">
              <div className="flex items-center justify-center gap-4">
                <span className="h-px flex-1 max-w-28 bg-gold/55" aria-hidden="true" />
                <h2 className="font-serif text-3xl font-semibold text-burgundy sm:text-[2.1rem]">
                  Our Ikkat Collections
                </h2>
                <span className="h-px flex-1 max-w-28 bg-gold/55" aria-hidden="true" />
              </div>
              <p className="mt-1 font-serif text-base italic text-ink-muted">
                Explore Our Wide Range of Handloom Products
              </p>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {COLLECTION_CARDS.map((card, idx) => (
                <motion.button
                  key={card.title}
                  type="button"
                  onClick={() => goToCategory(card.category)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="group flex overflow-hidden rounded-lg border border-gold/25 bg-[#FBF8F2] text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-md"
                >
                  <div className="w-[46%] shrink-0 overflow-hidden bg-cream">
                    <img
                      src={card.image}
                      alt={card.alt}
                      className="h-full min-h-[108px] w-full object-cover object-top transition-transform duration-500 group-hover:scale-108"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-3">
                    <h3 className="font-sans text-[13px] font-semibold leading-snug text-charcoal group-hover:text-maroon">
                      {card.title}
                    </h3>
                    <span className="mt-2.5 inline-flex items-center gap-1 font-sans text-[11px] font-medium text-maroon">
                      <span>Explore</span>
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Right: Cream Manufacturing Process Pill Box */}
          <motion.a
            href="#manufacturing"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="flex flex-col justify-between rounded-xl border border-gold/25 bg-[#EFE4D0]/85 px-4 py-5 shadow-xs transition-colors hover:border-gold/60 sm:px-6 lg:col-span-5"
          >
            <div className="text-center">
              <h2 className="font-serif text-xl font-semibold text-burgundy sm:text-2xl">
                Our Manufacturing Process
              </h2>
              <p className="font-serif text-sm italic text-ink-muted">
                From Yarn to Timeless Ikkat
              </p>
            </div>

            <div className="mt-5 grid grid-cols-5 items-start gap-1 sm:flex sm:items-start sm:justify-between sm:gap-1">
              {MINI_PROCESS.map((step, i) => (
                <div key={step.label} className="flex min-w-0 items-start justify-center sm:gap-1">
                  <div className="flex min-w-0 flex-col items-center text-center sm:w-14">
                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-ivory bg-cream shadow-xs sm:h-13 sm:w-13">
                      <img
                        src={step.image}
                        alt={step.label.replace('\n', ' ')}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <span className="mt-1.5 whitespace-pre-line font-sans text-[9px] font-medium leading-tight text-charcoal sm:text-[10px]">
                      {step.label}
                    </span>
                  </div>
                  {i < MINI_PROCESS.length - 1 && (
                    <ArrowRight
                      className="mt-4.5 hidden h-3 w-3 shrink-0 text-maroon/65 sm:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
