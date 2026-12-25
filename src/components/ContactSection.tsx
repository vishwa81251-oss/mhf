import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Mail, MessageCircle, Play } from 'lucide-react';
import { COMPANY, getMailtoUrl, getWhatsAppUrl } from '../data/company';
import { SectionHeading } from './SectionHeading';

export function ContactSection() {
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const buildSummary = () => {
    const lines = [
      `Hello ${COMPANY.name},`,
      '',
      message.trim() || 'I would like to enquire about your Ikkat products.',
      '',
      `Name: ${name.trim()}`,
      companyName.trim() ? `Company: ${companyName.trim()}` : '',
      email.trim() ? `Email: ${email.trim()}` : '',
      phone.trim() ? `Phone: ${phone.trim()}` : '',
    ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));
    return lines.join('\n');
  };

  const handleEmailSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `Enquiry from ${name.trim()}${companyName.trim() ? ` (${companyName.trim()})` : ''}`;
    window.location.href = getMailtoUrl(subject, buildSummary());
    setNotice(
      `Your email app has been prompted with a draft addressed to ${COMPANY.email}. Please send it from your email client to complete your enquiry.`
    );
  };

  const handleWhatsAppDraft = () => {
    if (!name.trim() || !message.trim()) {
      setNotice('Please enter your name and message before opening WhatsApp.');
      return;
    }
    window.open(getWhatsAppUrl(buildSummary()), '_blank', 'noopener,noreferrer');
    setNotice(
      'WhatsApp has been opened in a new tab with your pre-filled message. Press send there to reach our team.'
    );
  };

  return (
    <section id="contact" className="bg-cream py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Contact"
          title="Connect With Us"
          subtitle="For fabric varieties, dupatta and stole enquiries, or business partnerships, reach out directly through WhatsApp or email."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Direct contact details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="flex flex-col justify-between space-y-8 lg:col-span-5"
          >
            <div className="space-y-7">
              <div className="border-b border-gold/30 pb-6">
                <p className="font-sans text-[11px] font-medium tracking-[0.22em] text-maroon/75 uppercase">
                  WhatsApp Enquiry
                </p>
                <a
                  href={getWhatsAppUrl(`Hello ${COMPANY.name}, I would like to connect for a product enquiry.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 font-serif text-2xl font-semibold text-burgundy transition-colors hover:text-maroon sm:text-3xl"
                >
                  {COMPANY.whatsappDisplay}
                  <ExternalLink className="h-4 w-4 text-gold" aria-hidden="true" />
                </a>
                <p className="mt-1 font-sans text-sm text-ink-muted">
                  Fastest way to enquire about varieties and patterns.
                </p>
                <a
                  href={getWhatsAppUrl(`Hello ${COMPANY.name}, I would like to enquire about your Ikkat products.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-sans text-xs font-semibold tracking-wide text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#1FB859]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="border-b border-gold/30 pb-6">
                <p className="font-sans text-[11px] font-medium tracking-[0.22em] text-maroon/75 uppercase">
                  Email
                </p>
                <a
                  href={getMailtoUrl(`Enquiry — ${COMPANY.name}`)}
                  className="mt-2 block break-all font-serif text-xl font-semibold text-burgundy transition-colors hover:text-maroon sm:text-2xl"
                >
                  {COMPANY.email}
                </a>
                <a
                  href={getMailtoUrl(`Enquiry — ${COMPANY.name}`)}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-maroon/30 px-5 py-2.5 font-sans text-xs font-semibold tracking-wide text-maroon transition-colors hover:border-maroon hover:bg-maroon hover:text-ivory"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
              </div>

              <div>
                <p className="font-sans text-[11px] font-medium tracking-[0.22em] text-maroon/75 uppercase">
                  Historical Film
                </p>
                <a
                  href={COMPANY.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 font-sans text-sm font-medium text-burgundy underline decoration-gold/70 underline-offset-4 transition-colors hover:text-maroon"
                >
                  <Play className="h-3.5 w-3.5 fill-current text-maroon" aria-hidden="true" />
                  <span>{COMPANY.youtubeTitle}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Calm, honest enquiry composer (opens real mail client or WhatsApp — never fakes submission) */}
          <motion.form
            onSubmit={handleEmailSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="rounded-sm border border-gold/25 bg-ivory p-6 shadow-sm sm:p-9 lg:col-span-7"
          >
            <h3 className="font-serif text-2xl font-semibold text-burgundy">
              Prepare an Enquiry
            </h3>
            <p className="mt-1.5 font-sans text-sm text-ink-muted">
              Fill in your details to open a ready-to-send message in your email app or WhatsApp.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="mb-1.5 block font-sans text-xs font-medium tracking-wide text-charcoal"
                >
                  Name <span className="text-maroon">*</span>
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-sm border border-maroon/20 bg-ivory px-4 py-2.5 font-sans text-sm text-charcoal placeholder:text-ink-muted/60 focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-company"
                  className="mb-1.5 block font-sans text-xs font-medium tracking-wide text-charcoal"
                >
                  Company Name <span className="text-ink-muted">(optional)</span>
                </label>
                <input
                  id="enquiry-company"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Boutique / business name"
                  className="w-full rounded-sm border border-maroon/20 bg-ivory px-4 py-2.5 font-sans text-sm text-charcoal placeholder:text-ink-muted/60 focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-email"
                  className="mb-1.5 block font-sans text-xs font-medium tracking-wide text-charcoal"
                >
                  Email <span className="text-maroon">*</span>
                </label>
                <input
                  id="enquiry-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-sm border border-maroon/20 bg-ivory px-4 py-2.5 font-sans text-sm text-charcoal placeholder:text-ink-muted/60 focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-phone"
                  className="mb-1.5 block font-sans text-xs font-medium tracking-wide text-charcoal"
                >
                  Phone Number <span className="text-maroon">*</span>
                </label>
                <input
                  id="enquiry-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 ..."
                  className="w-full rounded-sm border border-maroon/20 bg-ivory px-4 py-2.5 font-sans text-sm text-charcoal placeholder:text-ink-muted/60 focus:border-gold focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="enquiry-message"
                className="mb-1.5 block font-sans text-xs font-medium tracking-wide text-charcoal"
              >
                Message <span className="text-maroon">*</span>
              </label>
              <textarea
                id="enquiry-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share the Ikkat fabrics, dupattas, or stoles you would like to enquire about..."
                className="w-full resize-y rounded-sm border border-maroon/20 bg-ivory px-4 py-2.5 font-sans text-sm text-charcoal placeholder:text-ink-muted/60 focus:border-gold focus:outline-none"
              />
            </div>

            {notice && (
              <p
                role="status"
                className="mt-4 rounded-sm border border-gold/45 bg-cream px-4 py-3 font-sans text-xs leading-relaxed text-burgundy"
              >
                {notice}
              </p>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-maroon px-6 py-3 font-sans text-sm font-semibold text-ivory transition-all hover:-translate-y-0.5 hover:bg-burgundy"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Open Email Draft</span>
              </button>
              <button
                type="button"
                onClick={handleWhatsAppDraft}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#25D366]/60 bg-[#25D366]/10 px-6 py-3 font-sans text-sm font-semibold text-[#157F3D] transition-all hover:bg-[#25D366] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send via WhatsApp</span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
