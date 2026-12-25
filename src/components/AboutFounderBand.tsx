import { motion } from 'framer-motion';
import { ArrowRight, Award, Factory, Layers } from 'lucide-react';
import founderImg from '../../assets/web/founder-kondal-gurram.webp';
import { COMPANY } from '../data/company';

const BADGES = [
  { icon: Award, line1: '40 Years', line2: 'of Experience' },
  { icon: Factory, line1: 'Own', line2: 'Manufacturing' },
  { icon: Layers, line1: 'Diverse Ikkat', line2: 'Collections' },
];

export function AboutFounderBand() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-ivory pt-8 pb-12 sm:pt-10 sm:pb-16 lg:pb-0"
    >
      {/* Subtle pale traditional Ikkat edge motifs */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 opacity-[0.06] xl:block"
        aria-hidden="true"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #641C2B 0, #641C2B 1px, transparent 0, transparent 22px), repeating-linear-gradient(-45deg, #C49A50 0, #C49A50 1px, transparent 0, transparent 22px)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 opacity-[0.06] xl:block"
        aria-hidden="true"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #641C2B 0, #641C2B 1px, transparent 0, transparent 22px), repeating-linear-gradient(-45deg, #C49A50 0, #C49A50 1px, transparent 0, transparent 22px)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: About Mallikarjuna Handloom Fabrics */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-4 lg:py-14"
          >
            <h2 className="font-serif text-3xl leading-[1.15] font-semibold text-burgundy sm:text-[2.3rem]">
              About Mallikarjuna Handloom Fabrics
            </h2>
            <p className="mt-4 font-sans text-sm leading-6 text-charcoal/85 sm:text-[15px]">
              With 40 years of experience, Mallikarjuna Handloom Fabrics brings together
              traditional handloom craftsmanship and a wide range of Ikkat fabrics,
              dupattas and stoles through our own manufacturing.
            </p>

            {/* 3 Circular antique gold badges matching interface.jpeg */}
            <div className="mt-7 grid grid-cols-3 gap-2 sm:gap-3">
              {BADGES.map(({ icon: Icon, line1, line2 }) => (
                <div key={line1} className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-2.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/55 bg-[#E7C887]/45 text-burgundy">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <p className="font-sans text-[11px] font-semibold text-charcoal">{line1}</p>
                    <p className="font-sans text-[10px] text-ink-muted">{line2}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Center: Actual Mr. Kondal Gurram portrait with soft golden halo ring */}
          <motion.div
            id="founder"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="relative flex items-end justify-center lg:col-span-4 lg:self-end"
          >
            {/* Soft warm cream-gold arch backdrop echoing interface.jpeg */}
            <div
              className="pointer-events-none absolute bottom-0 h-[88%] w-[92%] max-w-[360px] rounded-t-full bg-gradient-to-b from-[#EAD9B7]/65 via-[#F3EBDD]/70 to-transparent"
              aria-hidden="true"
            />
            <svg
              viewBox="0 0 320 320"
              className="pointer-events-none absolute top-4 h-72 w-72 text-gold/45 sm:h-80 sm:w-80"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="160" cy="160" r="142" stroke="currentColor" strokeWidth="6" strokeDasharray="340 60" opacity="0.55" />
              <circle cx="160" cy="160" r="126" stroke="currentColor" strokeWidth="2.5" opacity="0.4" />
            </svg>

            <div className="relative z-10 mx-auto w-[250px] overflow-hidden rounded-t-full border-x-4 border-t-4 border-ivory/90 bg-cream shadow-lg sm:w-[278px] lg:mb-0">
              <img
                src={founderImg}
                alt={`${COMPANY.founder}, ${COMPANY.founderRole} of ${COMPANY.name}`}
                className="aspect-[4/4.9] w-full scale-[1.18] object-cover object-[50%_18%]"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Right: Leadership Behind Our Legacy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="lg:col-span-4 lg:py-14"
          >
            <h2 className="font-serif text-3xl leading-[1.15] font-semibold text-burgundy sm:text-[2.2rem]">
              Leadership Behind Our Legacy
            </h2>
            <p className="mt-3 font-serif text-2xl font-semibold text-charcoal">
              {COMPANY.founder}
            </p>
            <p className="font-sans text-xs font-medium tracking-wide text-ink-muted">
              {COMPANY.founderRole}
            </p>
            <p className="mt-4 font-sans text-sm leading-6 text-charcoal/85 sm:text-[15px]">
              Mr. Kondal Gurram leads Mallikarjuna Handloom Fabrics with 40 years of
              experience in the handloom industry, representing a continued commitment to
              Ikkat manufacturing and traditional craftsmanship.
            </p>

            <a
              href="#heritage"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-2.5 font-sans text-xs font-semibold tracking-wide text-ivory shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-burgundy"
            >
              <span>Know More</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
