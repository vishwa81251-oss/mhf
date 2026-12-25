import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import imgEditorialBlack from '../../assets/web/editorial-black-ikkat.webp';
import imgWarpThreads from '../../assets/web/heritage-01-warp-threads.webp';
import { ABOUT_HIGHLIGHTS, COMPANY } from '../data/company';
import { SectionHeading } from './SectionHeading';

function ExperienceCounter({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(target);
      return;
    }
    const duration = 1200;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return <span ref={ref}>{count}</span>;
}

export function AboutSection() {
  return (
    <section id="about" className="bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Calm editorial image composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="grid grid-cols-12 gap-4 sm:gap-5">
              <div className="col-span-7 overflow-hidden rounded-sm bg-cream shadow-sm">
                <img
                  src={imgEditorialBlack}
                  alt="Handloom Ikkat fabric showing crisp geometric diamond motifs"
                  className="aspect-[3/4] h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="col-span-5 flex flex-col justify-between gap-4 pt-8 sm:gap-5 sm:pt-12">
                <div className="rounded-sm bg-maroon px-5 py-6 text-center text-ivory shadow-sm">
                  <p className="font-serif text-4xl font-semibold text-gold-soft sm:text-5xl">
                    <ExperienceCounter target={COMPANY.experienceYears} />
                  </p>
                  <p className="mt-1 font-sans text-[11px] font-medium tracking-[0.2em] text-ivory/90 uppercase">
                    Years of Experience
                  </p>
                </div>
                <div className="overflow-hidden rounded-sm bg-cream shadow-sm">
                  <img
                    src={imgWarpThreads}
                    alt="Artisan hands guiding colorful warp threads on a traditional loom"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Spacious company narrative */}
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="About Us"
              title="About Mallikarjuna Handloom Fabrics"
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-7 space-y-5 font-sans text-[15px] leading-7 text-ink-muted sm:text-base"
            >
              <p>
                Mallikarjuna Handloom Fabrics is dedicated to Ikkat textile manufacturing,
                bringing together traditional handloom craftsmanship and extensive industry
                experience. With 40 years of experience, the company specializes in
                manufacturing different varieties of Ikkat fabrics, dupattas and stoles.
              </p>
              <p>
                Our focus is on preserving traditional textile craftsmanship while offering a
                wide range of Ikkat varieties through our own manufacturing capabilities.
              </p>
            </motion.div>

            {/* Open hairline highlights — no heavy nested cards */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-gold/30 pt-8 sm:grid-cols-2"
            >
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
                    <h3 className="font-serif text-xl font-semibold text-burgundy">
                      {item.title}
                    </h3>
                  </div>
                  <p className="pl-4 font-sans text-sm leading-relaxed text-ink-muted">
                    {item.subtitle}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
