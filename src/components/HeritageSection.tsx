import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import vintageWorkshop from '../../assets/web/heritage-07-traditional-workshop.webp';
import vintageWeaver from '../../assets/web/heritage-08-master-weaver.webp';
import { COMPANY } from '../data/company';

const TIMELINE_POINTS = [
  { label: 'Heritage of Ikkat\nin Andhra Pradesh', active: false },
  { label: 'Traditional Craftsmanship', active: false },
  { label: 'Our Journey\nof 40 Years', active: true },
];

export function HeritageSection() {
  const [videoPlaying, setVideoPlaying] = useState(false);

  return (
    <section
      id="heritage"
      className="ikkat-weave-dark relative overflow-hidden bg-burgundy py-14 text-ivory sm:py-16 lg:py-18"
    >
      {/* Subtle geometric crimson diamond edge peeking from the right */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-40 opacity-35 lg:block"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='72' height='96' viewBox='0 0 72 96' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M36 6 L64 48 L36 90 L8 48 Z' fill='%23892334' stroke='%23E8D8C2' stroke-width='2' opacity='0.55'/%3E%3Cpath d='M36 26 L50 48 L36 70 L22 48 Z' fill='%23F3EBDD' opacity='0.35'/%3E%3C/svg%3E")`,
          backgroundSize: '72px 96px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: Heritage Title & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-3"
          >
            <h2 className="font-serif text-3xl leading-[1.12] font-medium text-ivory sm:text-[2.2rem]">
              A Legacy of Handloom Craftsmanship
            </h2>
            <p className="mt-2.5 font-serif text-lg italic text-[#ECCB7A]">
              Tradition Passed Through Generations
            </p>
            <p className="mt-4 font-sans text-sm leading-relaxed text-ivory/85">
              Watch the historical journey of Koyalagudem Ikkat work in 1980, featuring
              our founder&apos;s father and traditional handloom weaving.
            </p>
            <a
              href={COMPANY.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#E3BD6D] px-5 py-2.5 font-sans text-xs font-semibold tracking-wide text-burgundy shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#EDD08E]"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Watch on YouTube</span>
            </a>
          </motion.div>

          {/* Center: Framed vintage photo + YouTube player card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="grid items-stretch gap-4 sm:grid-cols-12 lg:col-span-6"
          >
            {/* Vintage framed weaver card (sepia warmth) */}
            <div className="hidden overflow-hidden rounded-sm border-2 border-gold/65 bg-cream/10 shadow-md sm:col-span-4 sm:block">
              <img
                src={vintageWeaver}
                alt="Traditional handloom weaver at work"
                className="h-full w-full object-cover sepia-[0.55] contrast-[1.08]"
                loading="lazy"
              />
            </div>

            {/* Interactive YouTube Embed */}
            <div className="relative overflow-hidden rounded-md border border-gold/45 bg-black shadow-xl sm:col-span-8">
              <div className="relative aspect-video h-full w-full">
                {videoPlaying ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${COMPANY.youtubeId}?autoplay=1&rel=0`}
                    title={COMPANY.youtubeTitle}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setVideoPlaying(true)}
                    className="group relative block h-full w-full overflow-hidden text-left"
                    aria-label={`Play historical video: ${COMPANY.youtubeTitle}`}
                  >
                    <img
                      src={`https://img.youtube.com/vi/${COMPANY.youtubeId}/hqdefault.jpg`}
                      onError={(e) => {
                        e.currentTarget.src = vintageWorkshop;
                      }}
                      alt={COMPANY.youtubeTitle}
                      className="h-full w-full object-cover grayscale-[0.45] transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/15 to-black/60" />

                    {/* Top video bar matching YouTube look */}
                    <div className="absolute inset-x-0 top-0 flex items-center gap-2.5 p-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-maroon text-[10px] font-semibold text-gold-soft">
                        MH
                      </span>
                      <span className="truncate font-sans text-xs font-medium text-white drop-shadow">
                        {COMPANY.youtubeTitle}
                      </span>
                    </div>

                    {/* Red YouTube Play button */}
                    <span className="absolute top-1/2 left-1/2 flex h-12 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-[#FF0000] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>

                    <div className="absolute right-3 bottom-2.5 font-sans text-[11px] font-medium text-white/90">
                      Archival Film · 1980
                    </div>
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right: Glowing Gold Vertical Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="lg:col-span-3 lg:pl-4"
          >
            <div className="relative space-y-6 pl-8">
              {/* Vertical line */}
              <span
                className="absolute top-2 bottom-2 left-[10px] w-px bg-gold/65"
                aria-hidden="true"
              />
              {TIMELINE_POINTS.map((point) => (
                <div key={point.label} className="relative">
                  <span
                    className={`absolute top-1 -left-8 h-5 w-5 rounded-full border-2 transition-all ${
                      point.active
                        ? 'border-[#F3D792] bg-[#E3BD6D] shadow-[0_0_16px_4px_rgba(227,189,109,0.65)]'
                        : 'border-gold-soft bg-burgundy'
                    }`}
                    aria-hidden="true"
                  />
                  <p
                    className={`whitespace-pre-line font-sans text-sm leading-snug ${
                      point.active ? 'font-semibold text-[#F3D792]' : 'text-ivory/90'
                    }`}
                  >
                    {point.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
