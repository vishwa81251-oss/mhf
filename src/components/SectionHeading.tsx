import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  tone?: 'light' | 'dark';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'light',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const isDark = tone === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-xl text-left'}
    >
      {eyebrow && (
        <p
          className={`mb-3 font-sans text-xs font-medium tracking-[0.22em] uppercase ${
            isDark ? 'text-gold-soft' : 'text-maroon/80'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-3xl leading-[1.15] font-semibold tracking-tight sm:text-4xl lg:text-[2.85rem] ${
          isDark ? 'text-ivory' : 'text-burgundy'
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-5 flex items-center gap-2 ${isCenter ? 'justify-center' : 'justify-start'}`}
        aria-hidden="true"
      >
        <span className="h-px w-10 bg-gold/70" />
        <span className="h-2 w-2 rotate-45 border border-gold bg-transparent" />
        <span className="h-px w-10 bg-gold/70" />
      </div>
      {subtitle && (
        <p
          className={`mt-5 font-sans text-[15px] leading-relaxed sm:text-base ${
            isDark ? 'text-ivory/80' : 'text-ink-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
