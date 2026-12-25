import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import heroSaree from '../../assets/web/hero-ikkat-saree.webp';
import doubleIkkat from '../../assets/web/product-double-ikkat.webp';
import teliaIkkat from '../../assets/web/product-telia-ikkat.webp';
import sicoFabric from '../../assets/web/product-sico-ikkat-fabric.webp';
import { COMPANY } from '../data/company';

const HERO_SLIDES = [
  {
    src: heroSaree,
    alt: 'Traditional handloom Ikkat weave draped in rich maroon, indigo, and gold',
  },
  {
    src: doubleIkkat,
    alt: 'Crimson Double Ikkat handloom fabric with white geometric motifs',
  },
  {
    src: teliaIkkat,
    alt: 'Telia Ikkat handloom fabric in deep maroon, ivory, and black motifs',
  },
  {
    src: sicoFabric,
    alt: 'Green and coral SICO Ikkat fabric with ornate woven border',
  },
];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const prevSlide = () => setIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setIndex((i) => (i + 1) % HERO_SLIDES.length);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-burgundy text-ivory"
    >
      {/* Background textile slide on right fading into maroon on left */}
      <div className="relative min-h-[470px] sm:min-h-[520px] lg:min-h-[560px]">
        <AnimatePresence mode="wait">
          <motion.img
            key={HERO_SLIDES[index].src}
            src={HERO_SLIDES[index].src}
            alt={HERO_SLIDES[index].alt}
            initial={{ opacity: 0.35, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="absolute inset-0 h-full w-full object-cover object-[75%_38%]"
            fetchPriority="high"
          />
        </AnimatePresence>

        {/* Rich deep maroon left fade matching interface.jpeg */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-burgundy via-burgundy/88 to-burgundy/25 sm:via-burgundy/80 sm:to-transparent"
          aria-hidden="true"
        />
        <div
          className="ikkat-weave-dark pointer-events-none absolute inset-y-0 left-0 w-1/2 opacity-80"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-burgundy/70 to-transparent"
          aria-hidden="true"
        />

        {/* Carousel Side Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous featured textile"
          className="absolute top-1/2 left-3 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/45 bg-burgundy/40 text-ivory backdrop-blur-xs transition-colors hover:border-gold-soft hover:bg-burgundy/70 sm:left-5 sm:flex"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next featured textile"
          className="absolute top-1/2 right-3 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/45 bg-burgundy/40 text-ivory backdrop-blur-xs transition-colors hover:border-gold-soft hover:bg-burgundy/70 sm:right-5 sm:flex"
        >
          <ArrowRight className="h-4 w-4" />
        </button>

        {/* Hero Copy (Left-aligned editorial lockup) */}
        <div className="relative z-10 mx-auto flex min-h-[470px] max-w-7xl items-center px-6 pt-14 pb-24 sm:min-h-[520px] sm:px-14 lg:min-h-[560px] lg:px-20">
          <div className="max-w-xl">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl leading-[1.08] font-medium tracking-[0.04em] text-ivory uppercase sm:text-5xl lg:text-[3.5rem]"
            >
              Mallikarjuna
              <span className="block">Handloom Fabrics</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14 }}
              className="mt-3 font-serif text-xl italic text-[#ECCB7A] sm:text-[1.6rem]"
            >
              {COMPANY.tagline}
            </motion.p>

            {/* Thin gold diamond divider */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0.6 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-4 flex origin-left items-center gap-2"
              aria-hidden="true"
            >
              <span className="h-px w-16 bg-gold/75" />
              <span className="h-1.5 w-1.5 rotate-45 border border-gold-soft" />
              <span className="h-1.5 w-1.5 rotate-45 border border-gold-soft" />
              <span className="h-px w-16 bg-gold/75" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="mt-5 max-w-md font-sans text-sm leading-relaxed text-ivory/90 sm:text-[15px]"
            >
              Discover the beauty of traditional Ikkat craftsmanship through four decades
              of manufacturing experience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.44 }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-full bg-[#E3BD6D] px-6 py-2.5 font-sans text-xs font-semibold tracking-wide text-burgundy shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EDD08E] sm:text-[13px]"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="#heritage"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/60 bg-burgundy/25 px-6 py-2.5 font-sans text-xs font-medium tracking-wide text-ivory backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-soft hover:bg-ivory/10 sm:text-[13px]"
              >
                <span>Discover Our Heritage</span>
                <Play className="h-3 w-3" aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom slide dots */}
        <div
          className="absolute bottom-11 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 sm:bottom-14"
          aria-label="Hero slides"
        >
          {HERO_SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show slide ${i + 1}`}
              className={`h-2.5 rounded-full border transition-all duration-300 ${
                i === index
                  ? 'w-2.5 border-[#E3BD6D] bg-[#E3BD6D]'
                  : 'w-2.5 border-ivory/70 bg-transparent hover:border-gold-soft'
              }`}
            />
          ))}
        </div>

        {/* Signature sweeping ivory curve matching interface.jpeg */}
        <svg
          viewBox="0 0 1440 82"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-px z-10 h-10 w-full sm:h-14 lg:h-[74px]"
          aria-hidden="true"
        >
          <path
            d="M0,0 C380,82 1040,86 1440,26 L1440,82 L0,82 Z"
            fill="#F8F3E9"
          />
        </svg>
      </div>
    </section>
  );
}
