import { motion } from 'framer-motion';
import { MANUFACTURING_STAGES } from '../data/heritage';
import { SectionHeading } from './SectionHeading';

export function ManufacturingSection() {
  return (
    <section id="manufacturing" className="bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Manufacturing"
          title="Our Manufacturing Expertise"
          subtitle="We specialize in different varieties of Ikkat textiles, bringing traditional handloom techniques and manufacturing experience together."
        />

        <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {MANUFACTURING_STAGES.map((stage, idx) => (
            <motion.article
              key={stage.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (idx % 3) * 0.08 }}
              className="group flex flex-col"
            >
              <div className="overflow-hidden rounded-sm bg-cream">
                <img
                  src={stage.image}
                  alt={stage.alt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="mt-5 flex items-baseline gap-3 border-t border-gold/30 pt-4">
                <span className="font-serif text-2xl font-medium text-gold">
                  {stage.step}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-burgundy">
                  {stage.title}
                </h3>
              </div>
              <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">
                {stage.description}
              </p>
            </motion.article>
          ))}
        </div>

        <p className="mx-auto mt-14 max-w-2xl text-center font-sans text-xs tracking-wide text-ink-muted/85">
          Note: Specific preparation and weaving steps vary depending on the yarn,
          pattern structure, and Ikkat variety being manufactured.
        </p>
      </div>
    </section>
  );
}
