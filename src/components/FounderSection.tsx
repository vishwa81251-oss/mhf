import { motion } from 'framer-motion';
import founderImg from '../../assets/web/founder-kondal-gurram.webp';
import { COMPANY } from '../data/company';
import { SectionHeading } from './SectionHeading';

export function FounderSection() {
  return (
    <section
      id="founder"
      className="ikkat-weave-dark relative overflow-hidden bg-burgundy py-20 text-ivory sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait preserved as supplied */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
          >
            <div className="relative">
              <div
                className="absolute -right-3 -bottom-3 h-full w-full rounded-sm border border-gold/45 sm:-right-4 sm:-bottom-4"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-sm bg-maroon shadow-xl">
                <img
                  src={founderImg}
                  alt={`${COMPANY.founder}, ${COMPANY.founderRole} of ${COMPANY.name}`}
                  className="aspect-[2/3] w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          {/* Leadership Biography */}
          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              tone="dark"
              eyebrow={COMPANY.founderRole}
              title="Leadership Behind Our Legacy"
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="mt-7 space-y-6"
            >
              <div>
                <p className="font-serif text-3xl font-medium text-gold-soft sm:text-4xl">
                  {COMPANY.founder}
                </p>
                <p className="mt-1 font-sans text-xs tracking-[0.22em] text-ivory/70 uppercase">
                  {COMPANY.founderRole} · {COMPANY.name}
                </p>
              </div>

              <p className="max-w-xl font-sans text-[15px] leading-8 text-ivory/85 sm:text-base">
                Mr. Kondal Gurram leads Mallikarjuna Handloom Fabrics with 40 years of
                experience in the handloom industry. His journey represents a continued
                commitment to Ikkat manufacturing, traditional craftsmanship and a wide
                variety of handloom products.
              </p>

              <blockquote className="border-l-2 border-gold/70 pl-5 font-serif text-xl italic leading-relaxed text-ivory/95 sm:text-2xl">
                “{COMPANY.supportingTagline}”
              </blockquote>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-gold/25 pt-6 font-sans text-xs tracking-[0.18em] text-gold-soft uppercase">
                <span>{COMPANY.experienceLabel} in Handloom</span>
                <span className="hidden h-1 w-1 rotate-45 bg-gold sm:inline-block" aria-hidden="true" />
                <span>{COMPANY.businessModel}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
