import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react';
import { COMPANY, NAV_LINKS, getWhatsAppUrl } from '../data/company';
import { PRODUCT_CATEGORIES, type ProductCategoryId } from '../data/products';

interface NavbarProps {
  onSelectCategory?: (category: ProductCategoryId) => void;
}

function BrandMonogram() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-9 w-9 shrink-0 text-gold-soft"
      fill="none"
      aria-hidden="true"
    >
      <path d="M20 2 L38 20 L20 38 L2 20 Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M20 7 L33 20 L20 33 L7 20 Z" stroke="currentColor" strokeWidth="1" opacity="0.85" />
      <path d="M20 12 L28 20 L20 28 L12 20 Z" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="20" cy="20" r="2.2" fill="currentColor" />
      <circle cx="20" cy="5.5" r="1" fill="currentColor" />
      <circle cx="20" cy="34.5" r="1" fill="currentColor" />
      <circle cx="5.5" cy="20" r="1" fill="currentColor" />
      <circle cx="34.5" cy="20" r="1" fill="currentColor" />
    </svg>
  );
}

export function Navbar({ onSelectCategory }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  useEffect(() => {
    const sections = ['home', 'about', 'heritage', 'manufacturing', 'products', 'gallery', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) setActiveHash(`#${visible.target.id}`);
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleCategoryJump = (category: ProductCategoryId) => {
    onSelectCategory?.(category);
    setDropdownOpen(false);
    setMenuOpen(false);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b border-gold/20 bg-burgundy text-ivory transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_6px_24px_-8px_rgba(30,6,12,0.55)]' : ''
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8 lg:px-10">
        {/* Left Brand Mark */}
        <a
          href="#home"
          onClick={() => setActiveHash('#home')}
          className="flex items-center gap-2.5 focus-visible:rounded-sm sm:gap-3"
          aria-label={`${COMPANY.name} — Home`}
        >
          <BrandMonogram />
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-base font-semibold tracking-[0.06em] text-ivory uppercase sm:text-lg">
              Mallikarjuna
            </span>
            <span className="font-serif text-[11px] font-medium tracking-[0.14em] text-gold-soft uppercase sm:text-xs">
              Handloom Fabrics
            </span>
          </span>
        </a>

        {/* Center Navigation */}
        <nav className="hidden items-center gap-6 lg:flex xl:gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeHash === item.href;

            if (item.label === 'Products') {
              return (
                <div key={item.href} ref={dropdownRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((o) => !o)}
                    aria-expanded={dropdownOpen}
                    className={`inline-flex items-center gap-1 py-1 font-sans text-[13px] font-medium tracking-wide transition-colors ${
                      isActive
                        ? 'border-b-2 border-gold-soft text-gold-soft'
                        : 'text-ivory/90 hover:text-gold-soft'
                    }`}
                  >
                    <span>Products</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 top-full z-50 mt-3 w-56 -translate-x-1/2 overflow-hidden rounded-md border border-gold/30 bg-ivory py-1.5 text-charcoal shadow-xl"
                      >
                        {PRODUCT_CATEGORIES.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => handleCategoryJump(cat.id)}
                            className="block w-full px-4 py-2 text-left font-sans text-[13px] transition-colors hover:bg-cream hover:text-maroon"
                          >
                            {cat.label}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHash(item.href)}
                className={`py-1 font-sans text-[13px] font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'border-b-2 border-gold-soft text-gold-soft'
                    : 'text-ivory/90 hover:text-gold-soft'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right WhatsApp Button */}
        <div className="flex items-center gap-3">
          <a
            href={getWhatsAppUrl(`Hello ${COMPANY.name}, I would like to enquire about your Ikkat collections.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 font-sans text-xs font-semibold tracking-wide text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1FB859] sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:border-gold-soft hover:text-gold-soft lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-[60] bg-burgundy/70 backdrop-blur-sm lg:hidden"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-72 max-w-[85vw] flex-col justify-between bg-ivory px-6 py-6 text-charcoal shadow-2xl"
              aria-label="Mobile navigation"
            >
              <div>
                <div className="flex items-center justify-between border-b border-gold/25 pb-4">
                  <div>
                    <p className="font-serif text-lg font-semibold text-burgundy">Mallikarjuna</p>
                    <p className="font-sans text-[10px] tracking-[0.2em] text-maroon/75 uppercase">
                      Handloom Fabrics
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-maroon/20 text-burgundy hover:bg-cream"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="mt-5 flex flex-col">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setActiveHash(item.href);
                        setMenuOpen(false);
                      }}
                      className="border-b border-gold/15 py-3 font-serif text-xl font-medium text-burgundy hover:text-maroon"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-3 pt-5">
                <a
                  href={getWhatsAppUrl(`Hello ${COMPANY.name}, I would like to enquire about your Ikkat collections.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-sans text-sm font-semibold text-white hover:bg-[#1FB859]"
                >
                  <MessageCircle className="h-4 w-4 fill-current" />
                  <span>Chat on WhatsApp</span>
                </a>
                <p className="text-center font-sans text-xs text-ink-muted">
                  {COMPANY.whatsappDisplay}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
